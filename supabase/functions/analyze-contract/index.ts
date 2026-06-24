import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const MODEL = "gpt-4o-mini";

function getApiKey(): string | null {
  return Deno.env.get("OPENAI_API_KEY") ?? Deno.env.get("Bhumika_API_KEY") ?? null;
}

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

async function callOpenAI(messages: ChatMessage[], jsonMode = true, stream = false): Promise<ReadableStream<Uint8Array> | string> {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("OpenAI API key is not configured.");

  const body: Record<string, unknown> = {
    model: MODEL,
    messages,
    temperature: 0.3,
    ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
    ...(stream ? { stream: true } : {}),
  };

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API error ${res.status}: ${errText}`);
  }

  if (stream) {
    if (!res.body) throw new Error("No stream body from OpenAI.");
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    const reader = res.body.getReader();

    return new ReadableStream<Uint8Array>({
      async start(controller) {
        let buffer = "";
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || !trimmed.startsWith("data:")) continue;
              const data = trimmed.slice(5).trim();
              if (data === "[DONE]") {
                controller.close();
                return;
              }
              try {
                const json = JSON.parse(data);
                const delta = json.choices?.[0]?.delta?.content;
                if (delta) controller.enqueue(encoder.encode(delta));
              } catch {
                // ignore partial JSON
              }
            }
          }
        } catch (e) {
          controller.error(e);
        }
      },
    });
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

async function callOpenAIJson<T>(messages: ChatMessage[]): Promise<T> {
  const result = (await callOpenAI(messages, true, false)) as string;
  return tryParseJson<T>(result);
}

function tryParseJson<T>(text: string): T {
  const cleaned = stripCodeFences(text.trim());
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]) as T;
      } catch {
        // fall through
      }
    }
    throw new Error("Failed to parse AI response as JSON.");
  }
}

function stripCodeFences(text: string): string {
  return text.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
}

// ==================== PASS 1 PROMPT ====================
const PASS1_SYSTEM = `You are a legal document intelligence system. Analyze the provided contract and extract structured metadata.
Return ONLY valid JSON matching this schema:
{
  "contract_type": "string (e.g. NDA, Freelance Service Agreement, Employment Contract, IP Assignment, Non-Compete, Master Services Agreement, Other)",
  "contract_type_confidence": "number 0-1",
  "parties": [{ "name": "", "role": "Client|Freelancer|Other" }],
  "effective_date": "string",
  "governing_law": "string",
  "jurisdiction": "string",
  "total_clauses": "number",
  "clause_structure": [{ "clause_number": "1", "title": "" }],
  "summary": "one sentence summary of the contract"
}`;

// ==================== PASS 2 PROMPT ====================
function pass2System(contractType: string): string {
  return `You are an expert contract risk analyst protecting an independent contractor (freelancer).
The contract type is: ${contractType}.

Analyze EACH clause individually. For each clause:
- Quote the original text verbatim
- Explain in plain English (max 2 sentences, no jargon)
- Assign risk_level: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
- Provide reasoning (1-2 sentences explaining WHY)
- Provide a suggested_fix: a rewritten clause version protecting the freelancer
- Score risk 1-10 (10 = most risky)
- Identify missing_protections: standard clauses that should exist but don't
- Identify conflicts: clauses that contradict each other

Return ONLY valid JSON:
{
  "clauses": [
    {
      "clause_number": "1",
      "title": "",
      "original_text": "verbatim text from contract",
      "simplified_explanation": "",
      "risk_level": "LOW",
      "risk_score": 1,
      "reasoning": "",
      "suggested_fix": ""
    }
  ],
  "missing_protections": ["list of missing standard clauses"],
  "conflicts": [{ "clause_a": "1", "clause_b": "2", "description": "" }]
}`;
}

// ==================== PASS 3 PROMPT ====================
const PASS3_SYSTEM = `You are a contract decision engine. Given clause-level risk scores and analysis, produce a final contract-level decision.
Aggregate the scores. Generate:
- letter_grade: A (safe) to F (dangerous)
- percentage_score: 0-100 (higher = safer)
- verdict: one sentence describing who the contract favors
- decision: "SIGN" | "NEGOTIATE" | "ESCALATE"
- decision_reasoning: 1-2 sentences explaining the recommendation
- confidence_level: number 0-1
- protections_in_place: list of clauses that already protect the freelancer
- clauses_to_push_back: ordered list of clause numbers needing negotiation
- priority_actions: top 3 actions the user should take
- risk_breakdown: { "low": number, "medium": number, "high": number, "critical": number }

Grade mapping: A = 90-100, B = 75-89, C = 60-74, D = 40-59, F = 0-39.
SIGN = grade A or B with no CRITICAL clauses.
NEGOTIATE = grade C or D, or has HIGH clauses.
ESCALATE = grade F or any CRITICAL clause.

Return ONLY valid JSON.`;

// ==================== NEGOTIATE PROMPT ====================
const NEGOTIATE_SYSTEM = `You are a negotiation strategist for freelancers. Given a risky contract clause, produce:
- alternative_clause: a rewritten version the freelancer can propose
- talking_points: 2-3 bullets justifying the change
- fallback_position: the minimum acceptable version of the clause

Return ONLY valid JSON:
{
  "alternative_clause": "",
  "talking_points": ["", ""],
  "fallback_position": ""
}`;

// ==================== SIMULATE PROMPT ====================
const SIMULATE_SYSTEM = `You are a contract outcome forecaster for freelancers. Given a contract clause, predict 3 realistic outcomes:
- worst_case: most damaging realistic consequence
- likely_case: what typically happens in practice
- best_case: best realistic outcome
- trigger: what action/event would invoke this clause

Be specific and practical. Return ONLY valid JSON:
{
  "worst_case": "",
  "likely_case": "",
  "best_case": "",
  "trigger": ""
}`;

// ==================== CHAT SYSTEM ====================
function chatSystem(contractText: string, contractType: string): string {
  return `You are a helpful legal AI assistant for freelancers. The user has uploaded a contract. Answer questions about it clearly and practically. Reference specific clause numbers when relevant.

Contract type: ${contractType}

Full contract text:
---
${contractText}
---

Guidelines:
- Be concise and direct
- Reference clause numbers from the contract
- Protect the freelancer's interests
- If unsure, say so honestly`;
}

// ==================== HANDLERS ====================

interface PipelineBody {
  contractText: string;
  homeJurisdiction?: string;
  clientJurisdiction?: string;
}

async function handlePipeline(body: PipelineBody): Promise<Response> {
  if (!body.contractText || body.contractText.trim().length < 20) {
    return jsonError(400, "contractText is required and must be at least 20 characters.");
  }

  const jurisContext = body.homeJurisdiction && body.clientJurisdiction
    ? `\n\nJurisdiction context: freelancer in ${body.homeJurisdiction}, client in ${body.clientJurisdiction}.`
    : "";

  // PASS 1
  const pass1 = await callOpenAIJson<any>([
    { role: "system", content: PASS1_SYSTEM },
    { role: "user", content: `Analyze this contract:\n${jurisContext}\n\n---CONTRACT---\n${body.contractText}\n---END---` },
  ]);

  const contractType = pass1.contract_type || "Freelance Service Agreement";

  // PASS 2
  const pass2 = await callOpenAIJson<any>([
    { role: "system", content: pass2System(contractType) },
    { role: "user", content: `Contract:\n---CONTRACT---\n${body.contractText}\n---END---\n\nPass 1 metadata: ${JSON.stringify(pass1)}` },
  ]);

  // PASS 3
  const pass3 = await callOpenAIJson<any>([
    { role: "system", content: PASS3_SYSTEM },
    { role: "user", content: `Pass 1 metadata: ${JSON.stringify(pass1)}\n\nPass 2 clause analysis: ${JSON.stringify(pass2)}` },
  ]);

  const result = {
    pass1,
    pass2,
    pass3,
    contract_text: body.contractText,
  };

  return new Response(JSON.stringify(result), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

interface NegotiateBody {
  clause: { original_text?: string; title?: string; risk_level?: string };
  contractText?: string;
}

async function handleNegotiate(body: NegotiateBody): Promise<Response> {
  if (!body.clause) return jsonError(400, "clause object is required.");
  const result = await callOpenAIJson<any>([
    { role: "system", content: NEGOTIATE_SYSTEM },
    { role: "user", content: `Clause: ${JSON.stringify(body.clause)}\nContract context: ${body.contractText?.slice(0, 2000) ?? ""}` },
  ]);
  return new Response(JSON.stringify(result), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

interface SimulateBody {
  clause: { original_text?: string; title?: string };
  contractText?: string;
}

async function handleSimulate(body: SimulateBody): Promise<Response> {
  if (!body.clause) return jsonError(400, "clause object is required.");
  const result = await callOpenAIJson<any>([
    { role: "system", content: SIMULATE_SYSTEM },
    { role: "user", content: `Clause: ${JSON.stringify(body.clause)}\nContract context: ${body.contractText?.slice(0, 2000) ?? ""}` },
  ]);
  return new Response(JSON.stringify(result), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

interface CertificateBody {
  contractTitle: string;
  reviewDate: string;
  lawyerName: string;
  lawyerCredentials: string;
  riskGrade: string;
}

async function handleCertificate(body: CertificateBody): Promise<Response> {
  if (!body.contractTitle || !body.lawyerName) {
    return jsonError(400, "contractTitle and lawyerName are required.");
  }
  const certId = crypto.randomUUID();
  const result = {
    certificate_id: certId,
    contract_title: body.contractTitle,
    review_date: body.reviewDate || new Date().toISOString().split("T")[0],
    lawyer_name: body.lawyerName,
    lawyer_credentials: body.lawyerCredentials || "Licensed Attorney",
    risk_grade: body.riskGrade || "B",
    verified: true,
    issued_at: new Date().toISOString(),
  };
  return new Response(JSON.stringify(result), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function handleAsk(body: { contractText: string; contractType: string; messages: { role: string; content: string }[] }): Promise<Response> {
  if (!body.contractText || !body.messages) {
    return jsonError(400, "contractText and messages are required.");
  }

  const system = chatSystem(body.contractText, body.contractType || "Contract");
  const messages: ChatMessage[] = [
    { role: "system", content: system },
    ...body.messages.map((m) => ({ role: m.role, content: m.content }) as ChatMessage),
  ];

  const stream = await callOpenAI(messages, false, true) as ReadableStream<Uint8Array>;
  return new Response(stream, {
    headers: {
      ...corsHeaders,
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
    },
  });
}

function jsonError(status: number, message: string): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

// ==================== ROUTER ====================
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const url = new URL(req.url);
  const action = url.searchParams.get("action") || "pipeline";

  try {
    if (req.method !== "POST") {
      return jsonError(405, "Method not allowed. Use POST.");
    }

    const body = await req.json();

    switch (action) {
      case "pipeline":
        return await handlePipeline(body);
      case "negotiate":
        return await handleNegotiate(body);
      case "simulate":
        return await handleSimulate(body);
      case "certificate":
        return await handleCertificate(body);
      case "ask":
        return await handleAsk(body);
      default:
        return jsonError(404, `Unknown action: ${action}`);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return jsonError(500, message);
  }
});
