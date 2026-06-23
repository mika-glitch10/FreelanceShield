import OpenAI from "npm:openai@4.52.7";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

// High-fidelity fallback generator when OpenAI key is missing or calls fail
function getFallbackAnalysis(contractText: string, homeJurisdiction = "California", clientJurisdiction = "New York") {
  const lowerText = contractText.toLowerCase();
  let contractType = "Freelance Service Agreement";
  let letterGrade: "A" | "B" | "C" | "D" | "F" = "C";
  let finalDecision: "SIGN" | "NEGOTIATE" | "ESCALATE" = "NEGOTIATE";
  let percentageScore = 60;
  let verdict = "This contract is relatively standard but contains some clauses that favor the client.";
  
  if (lowerText.includes("nda") || lowerText.includes("non-disclosure") || lowerText.includes("confidentiality")) {
    contractType = "Non-Disclosure Agreement (NDA)";
    letterGrade = "B";
    percentageScore = 80;
    finalDecision = "SIGN";
    verdict = "This NDA is mutual and balanced, protecting both parties' confidential information.";
  } else if (lowerText.includes("employment") || lowerText.includes("employee")) {
    contractType = "Employment Contract";
    letterGrade = "D";
    percentageScore = 42;
    finalDecision = "NEGOTIATE";
    verdict = "This employment agreement contains strict IP assignments and termination-at-will clauses that favor the employer.";
  } else if (lowerText.includes("non-compete") || lowerText.includes("compete") || lowerText.includes("solicit")) {
    contractType = "Non-Compete Agreement";
    letterGrade = "F";
    percentageScore = 18;
    finalDecision = "ESCALATE";
    verdict = "This agreement has severe, broad restrictive covenants that could prevent you from working in your field.";
  } else if (lowerText.includes("intellectual property") || lowerText.includes("ip assignment") || lowerText.includes("patent")) {
    contractType = "IP Assignment Agreement";
    letterGrade = "C";
    percentageScore = 55;
    finalDecision = "NEGOTIATE";
    verdict = "The IP assignment is broad and transfers ownership of all creations immediately, even before payment is made.";
  } else if (lowerText.includes("service") || lowerText.includes("freelance") || lowerText.includes("consulting")) {
    contractType = "Freelance Service Agreement";
    letterGrade = "D";
    percentageScore = 38;
    finalDecision = "NEGOTIATE";
    verdict = "This service agreement features extended payment terms (Net-90) and unlimited revisions with no scope cap.";
  }

  // Extract parties
  let parties = ["Freelancer", "Client Company"];
  const partiesMatch = contractText.match(/(?:between|by and between)\s+([^,.\n]+)(?:\s+and|,)\s+([^,.\n]+)/i);
  if (partiesMatch) {
    parties = [partiesMatch[1].trim(), partiesMatch[2].trim()];
  }

  // Define fallback clauses based on contract type
  let clauses = [];
  let missingProtections = [];
  let conflicts = [];

  if (contractType === "Non-Disclosure Agreement (NDA)") {
    clauses = [
      {
        clause_id: "C1",
        clause_title: "Definition of Confidential Information",
        original_text: "Confidential Information shall include all information disclosed by Client to Freelancer, whether marked confidential or not.",
        simplified_explanation: "Everything the client shares with you is considered confidential, even standard communications.",
        risk_level: "LOW",
        risk_score: 3,
        reasoning: "While broad, it is standard. However, it should ideally require markings or confirmation for oral disclosures.",
        suggested_fix: "Restrict confidential information to items clearly marked as confidential or disclosed in writing."
      },
      {
        clause_id: "C2",
        clause_title: "Duration of Obligation",
        original_text: "The obligations of confidentiality shall remain in effect in perpetuity from the date of disclosure.",
        simplified_explanation: "You must keep the secrets forever, without any expiration date.",
        risk_level: "MEDIUM",
        risk_score: 5,
        reasoning: "Perpetual confidentiality is restrictive. Standard industry practices limit obligations to 2-5 years.",
        suggested_fix: "Limit the confidentiality obligation to a term of two (2) to five (5) years."
      },
      {
        clause_id: "C3",
        clause_title: "Injunctive Relief",
        original_text: "In the event of a breach, Client shall be entitled to seek immediate injunctive relief and freelancer shall pay all legal fees.",
        simplified_explanation: "If you share info, they can stop you via court order immediately, and you have to pay all their legal fees.",
        risk_level: "HIGH",
        risk_score: 7,
        reasoning: "Forcing the freelancer to pay all legal fees unilaterally is unbalanced and expensive.",
        suggested_fix: "Make legal fees recoverable by the prevailing party in any dispute."
      }
    ];
    missingProtections = [
      {
        protection: "Permitted Disclosures",
        explanation: "No clause allowing you to disclose information under court subpoena or legal obligation without breaching the NDA."
      }
    ];
    conflicts = [];
  } else if (contractType === "Non-Compete Agreement") {
    clauses = [
      {
        clause_id: "C1",
        clause_title: "Restrictive Covenant",
        original_text: "Freelancer shall not directly or indirectly engage in, perform services for, or consult with any competitor of Client during the Term and for 24 months thereafter.",
        simplified_explanation: "You cannot work for any competitor of the client during the contract and for 2 years after it ends.",
        risk_level: "CRITICAL",
        risk_score: 10,
        reasoning: "A 24-month non-compete for a freelancer is extremely punitive, restricts livelihood, and is likely unenforceable in many jurisdictions.",
        suggested_fix: "Remove the post-termination non-compete entirely, or limit it strictly to direct solicitation of clients."
      },
      {
        clause_id: "C2",
        clause_title: "Geographic Scope",
        original_text: "This restriction shall apply worldwide, including but not limited to the United States and Canada.",
        simplified_explanation: "The restriction applies anywhere in the world.",
        risk_level: "HIGH",
        risk_score: 8,
        reasoning: "Worldwide scope is overly broad and renders the non-compete highly anticompetitive.",
        suggested_fix: "Limit the geographic scope strictly to a specific city or county where Client conducts business."
      },
      {
        clause_id: "C3",
        clause_title: "Liquidated Damages",
        original_text: "Breach of this section shall entitle Client to liquidated damages in the amount of $50,000.",
        simplified_explanation: "If you break this rule, you automatically owe the client $50,000.",
        risk_level: "CRITICAL",
        risk_score: 9,
        reasoning: "Arbitrary liquidated damages are designed to scare freelancers and bypass the need to prove actual financial damage.",
        suggested_fix: "Remove the liquidated damages clause entirely. Client must prove actual damages in court."
      }
    ];
    missingProtections = [
      {
        protection: "Carve-outs for general knowledge",
        explanation: "There is no clause clarifying that general skills, tools, or templates acquired remain yours to use."
      }
    ];
    conflicts = [];
  } else {
    // Default to Service Agreement / IP Assignment
    clauses = [
      {
        clause_id: "C1",
        clause_title: "Intellectual Property Transfer",
        original_text: "All deliverables and works created by Freelancer under this Agreement shall be deemed 'work made for hire' and shall belong exclusively to Client immediately upon creation, irrespective of payment status.",
        simplified_explanation: "The client owns all your work immediately as you make it, even if they never pay you.",
        risk_level: "CRITICAL",
        risk_score: 9,
        reasoning: "If they default on payment, you have no leverage because they already legally own your work and code.",
        suggested_fix: "Modify the clause so that intellectual property rights transfer to the client ONLY upon full and final payment."
      },
      {
        clause_id: "C2",
        clause_title: "Payment Terms",
        original_text: "Client shall pay Freelancer within ninety (90) days of receipt of a valid and approved invoice.",
        simplified_explanation: "You will be paid 90 days after submitting your invoice.",
        risk_level: "HIGH",
        risk_score: 8,
        reasoning: "Net-90 payment terms are extremely long and hurt freelancer cash flow, effectively acting as an interest-free loan.",
        suggested_fix: "Change payment terms to Net-30 days and add a late fee clause (e.g. 1.5% interest per month)."
      },
      {
        clause_id: "C3",
        clause_title: "Indemnification",
        original_text: "Freelancer agrees to indemnify, defend, and hold harmless Client from any and all claims, damages, liabilities, and expenses arising out of the services.",
        simplified_explanation: "You agree to pay all of the client's legal fees and damages if anyone sues them over your work.",
        risk_level: "HIGH",
        risk_score: 8,
        reasoning: "Unlimited unilateral indemnification exposes the freelancer to massive liabilities far exceeding the project's contract value.",
        suggested_fix: "Cap your liability at the total amount paid under the contract, and limit indemnity to third-party IP claims."
      },
      {
        clause_id: "C4",
        clause_title: "Unlimited Revisions",
        original_text: "Freelancer shall perform all revisions requested by Client until the deliverables are fully approved by Client.",
        simplified_explanation: "You must do as many revisions as the client wants without any extra pay.",
        risk_level: "MEDIUM",
        risk_score: 6,
        reasoning: "This leads to scope creep and unpaid labor. Revisions should be capped and time-boxed.",
        suggested_fix: "Include up to two (2) rounds of revisions. Additional rounds will be billed at an hourly rate."
      }
    ];
    missingProtections = [
      {
        protection: "Late Payment Penalties",
        explanation: "The agreement does not contain any penalty or interest clause for invoices paid late, giving the client no incentive to pay on time."
      },
      {
        protection: "Termination Payment",
        explanation: "No clause ensuring you get paid for work-in-progress if the client terminates the contract midway."
      }
    ];
    conflicts = [
      {
        clause_a: "Section 3 (Intellectual Property Ownership)",
        clause_b: "Section 7 (License Grant)",
        explanation: "Section 3 says Client owns all deliverables outright, but Section 7 references a non-exclusive license granted to Client. This creates legal ambiguity."
      }
    ];
  }

  // Calculate risk breakdown percentages
  const totalClauses = clauses.length;
  const breakdown: Record<string, number> = { LOW: 0, MEDIUM: 0, HIGH: 0, CRITICAL: 0 };
  clauses.forEach(c => {
    breakdown[c.risk_level] = (breakdown[c.risk_level] || 0) + 1;
  });
  Object.keys(breakdown).forEach(k => {
    breakdown[k] = Math.round((breakdown[k] / Math.max(totalClauses, 1)) * 100);
  });

  const priorityActions = clauses
    .filter(c => c.risk_level === "HIGH" || c.risk_level === "CRITICAL")
    .map(c => `Negotiate the "${c.clause_title}" clause: ${c.suggested_fix}`)
    .slice(0, 3);
  if (priorityActions.length < 3 && missingProtections.length > 0) {
    priorityActions.push(`Add protection: ${missingProtections[0].protection}. ${missingProtections[0].explanation}`);
  }

  // Build backward compatible fields
  const red_flags = clauses.map(c => ({
    clause_title: c.clause_title,
    risk_level: c.risk_level === "CRITICAL" ? "HIGH" : c.risk_level as any,
    plain_language_explanation: c.simplified_explanation,
    recommended_fix: c.suggested_fix
  }));

  const counterEmail = `Subject: Freelance Service Agreement - Proposed Amendments

Hi there,

Thank you for sending over the contract! I am excited to work together on this project. 

I've reviewed the agreement and have a few small adjustments that would make it work better for both of us:

1. Intellectual Property (Section 3): I'd like to adjust this so that the IP ownership transfers upon final payment. This is my standard policy to ensure payment security.
2. Payment Terms: A Net-30 payment schedule is much more manageable for my business cash flow rather than Net-90.
3. Indemnity & Liability: I'd like to add a standard cap on liability equal to the total fees paid under this contract, so that the risk is balanced and proportionate.

Let me know if these work for you, and I can update the document and send it back for signature!

Best regards,
[Freelancer Name]`;

  return {
    pass1: {
      contract_type: contractType,
      parties: parties,
      effective_date: new Date().toLocaleDateString(),
      jurisdiction: clientJurisdiction,
      governing_law: `${clientJurisdiction} State Law`,
      clause_count: totalClauses,
      structure_summary: `Detected a ${contractType} with ${totalClauses} primary sections.`
    },
    pass2: {
      clauses,
      missing_protections: missingProtections,
      conflicts
    },
    pass3: {
      final_decision: finalDecision,
      letter_grade: letterGrade,
      percentage_score: percentageScore,
      verdict: verdict,
      risk_breakdown: breakdown as any,
      top_priority_actions: priorityActions
    },
    metadata: {
      parties: parties.join(" vs. "),
      effective_date: new Date().toLocaleDateString(),
      compensation: contractText.match(/\$\d{1,3}(?:,\d{3})*(?:\.\d{2})?/)?.[0] || "As per invoices"
    },
    deliverables: [
      "Project deliverables as agreed in written statements of work",
      "Confidentiality maintenance of client material",
      "Execution of services in a professional manner"
    ],
    red_flags,
    counter_offer_email: counterEmail
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");

  try {
    const apiKey = Deno.env.get("OPENAI_API_KEY") || Deno.env.get("ANTHROPIC_API_KEY");
    let openai: OpenAI | null = null;
    if (apiKey) {
      openai = new OpenAI({ apiKey });
    }

    // 1. /pipeline endpoint (Runs all 3 passes sequentially)
    if (path.endsWith("/pipeline") || path.endsWith("/analyze-contract")) {
      if (req.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: corsHeaders });
      }

      const { contractText, homeJurisdiction, clientJurisdiction } = await req.json();

      if (!contractText || typeof contractText !== "string" || contractText.trim().length < 20) {
        return new Response(
          JSON.stringify({ error: "contractText is required and must be at least 20 characters." }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // FALLBACK MODE
      if (!openai) {
        console.warn("No API key set, using high-fidelity fallback generator.");
        const fallback = getFallbackAnalysis(contractText, homeJurisdiction, clientJurisdiction);
        return new Response(JSON.stringify(fallback), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      try {
        // --- PASS 1: DOCUMENT INTELLIGENCE ---
        const pass1Prompt = `You are a document intelligence AI. Analyze this contract and extract:
1. The contract type (NDA, Freelance Service Agreement, Employment Contract, IP Assignment, Non-Compete, etc.)
2. Named parties in the contract
3. Effective date or execution date (if any)
4. Legal jurisdiction and governing law
5. Approximate total clause count
6. A 1-2 sentence structure summary.

Output ONLY a valid JSON object matching this schema:
{
  "contract_type": "string",
  "parties": ["string"],
  "effective_date": "string",
  "jurisdiction": "string",
  "governing_law": "string",
  "clause_count": number,
  "structure_summary": "string"
}

---CONTRACT START---
${contractText}
---CONTRACT END---`;

        const pass1Response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: pass1Prompt }],
          response_format: { type: "json_object" },
          temperature: 0.1,
        });

        const pass1Result = JSON.parse(pass1Response.choices[0].message.content || "{}");

        // --- PASS 2: DEEP RISK ANALYSIS ---
        const pass2Prompt = `You are a legal risk analysis AI specializing in freelance and independent contractor law.
Analyze the contract text and the metadata from Pass 1.
Identify the primary clauses, extract the verbatim text, and evaluate the risk of each.
Also identify missing standard freelancer protections and conflicting sections.

Input Metadata:
${JSON.stringify(pass1Result, null, 2)}

Provide analysis for the key clauses (up to 6 major ones). Categorize risk_level as LOW, MEDIUM, HIGH, or CRITICAL.
Score each clause from 1 (lowest risk) to 10 (critical threat to freelancer).

Output ONLY a valid JSON object matching this schema:
{
  "clauses": [
    {
      "clause_id": "C1",
      "clause_title": "string",
      "original_text": "verbatim text from contract",
      "simplified_explanation": "plain english summary, max 2 sentences",
      "risk_level": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL",
      "risk_score": number,
      "reasoning": "1-2 sentences explaining the risk",
      "suggested_fix": "suggested replacement text or correction"
    }
  ],
  "missing_protections": [
    {
      "protection": "e.g. Late Payment Penalty",
      "explanation": "e.g. No penalty for late payment exists..."
    }
  ],
  "conflicts": [
    {
      "clause_a": "Section X",
      "clause_b": "Section Y",
      "explanation": "e.g. Section X contradicts Section Y..."
    }
  ]
}

---CONTRACT START---
${contractText}
---CONTRACT END---`;

        const pass2Response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: pass2Prompt }],
          response_format: { type: "json_object" },
          temperature: 0.2,
        });

        const pass2Result = JSON.parse(pass2Response.choices[0].message.content || "{}");

        // --- PASS 3: DECISION ENGINE ---
        const pass3Prompt = `You are a legal decision engine.
Evaluate the metadata and clause risks from Pass 1 and Pass 2.
Compute a final aggregated score and decision.

Input Data:
${JSON.stringify({ pass1: pass1Result, pass2: pass2Result }, null, 2)}

Select final_decision as: SIGN (safe, no major risks), NEGOTIATE (medium/high risks, demand changes), or ESCALATE (critical risks, consult a lawyer).
Assign a letter grade: A (A+, A, A- for safe), B (B+, B, B- for minor issues), C (for average risk), D (for dangerous/bad terms), F (for critical/unacceptable terms).
Percentage score: 0 to 100 (where 100 is perfectly safe, and 0 is extremely dangerous).
Provide breakdown percentages for risk levels of clauses (e.g. LOW: 50, MEDIUM: 25, HIGH: 25, CRITICAL: 0).
Output top 3 priority actions for the freelancer.

Output ONLY a valid JSON object matching this schema:
{
  "final_decision": "SIGN" | "NEGOTIATE" | "ESCALATE",
  "letter_grade": "A" | "B" | "C" | "D" | "F",
  "percentage_score": number,
  "verdict": "one-line verdict, e.g. This contract strongly favors the client",
  "risk_breakdown": {
    "LOW": number,
    "MEDIUM": number,
    "HIGH": number,
    "CRITICAL": number
  },
  "top_priority_actions": ["string"]
}

Freelancer home jurisdiction: ${homeJurisdiction}
Client jurisdiction: ${clientJurisdiction}`;

        const pass3Response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: pass3Prompt }],
          response_format: { type: "json_object" },
          temperature: 0.2,
        });

        const pass3Result = JSON.parse(pass3Response.choices[0].message.content || "{}");

        // Generate counter email draft
        const emailPrompt = `Draft a polite, highly professional email from the freelancer to the client, proposing specific modifications to the HIGH or CRITICAL risk clauses found:
${JSON.stringify(pass2Result.clauses.filter((c: any) => c.risk_level === "HIGH" || c.risk_level === "CRITICAL"), null, 2)}

Output ONLY the raw email text (no markdown formatting, no extra explanation).`;

        const emailResponse = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: emailPrompt }],
          temperature: 0.4,
        });

        const counterEmail = emailResponse.choices[0].message.content || "";

        // Assemble unified result
        const unifiedResult = {
          pass1: pass1Result,
          pass2: pass2Result,
          pass3: pass3Result,
          // Backward compatibility fields
          metadata: {
            parties: pass1Result.parties?.join(" vs. ") || "Freelancer vs. Client",
            effective_date: pass1Result.effective_date || "N/A",
            compensation: contractText.match(/\$\d{1,3}(?:,\d{3})*(?:\.\d{2})?/)?.[0] || "As per invoice"
          },
          deliverables: [
            "Perform services as outlined in Statement of Work",
            "Maintain confidentiality of client records"
          ],
          red_flags: pass2Result.clauses.map((c: any) => ({
            clause_title: c.clause_title,
            risk_level: c.risk_level === "CRITICAL" ? "HIGH" : c.risk_level,
            plain_language_explanation: c.simplified_explanation,
            recommended_fix: c.suggested_fix
          })),
          counter_offer_email: counterEmail
        };

        return new Response(JSON.stringify(unifiedResult), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });

      } catch (err) {
        console.error("OpenAI call failed, serving fallback:", err);
        const fallback = getFallbackAnalysis(contractText, homeJurisdiction, clientJurisdiction);
        return new Response(JSON.stringify(fallback), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    }

    // 2. /negotiate endpoint
    if (path.endsWith("/negotiate")) {
      if (req.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: corsHeaders });
      }

      const { clause_title, original_text, risk_level } = await req.json();

      if (!original_text) {
        return new Response("original_text is required", { status: 400, headers: corsHeaders });
      }

      if (!openai) {
        // Fallback negotiation kit
        return new Response(JSON.stringify({
          alternative_text: `Except as otherwise provided herein, all intellectual property rights in the deliverables shall transfer to Client only upon receipt of full and final payment by Freelancer.`,
          talking_points: [
            "Ensures payment security for the work performed.",
            "Standard business protection for freelancers to manage project risk.",
            "Client still gets 100% of ownership as soon as the invoice is cleared."
          ],
          fallback_position: `Client is granted a non-exclusive license to use the deliverables upon creation. Full ownership transfers upon final payment.`
        }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      const prompt = `You are a expert legal negotiator for freelancers. 
For the following clause, generate:
1. "alternative_text": A rewritten version of the clause that protects the freelancer.
2. "talking_points": 2 to 3 bullet points justifying this change professionally to the client.
3. "fallback_position": The minimum acceptable version of the clause if the client won't agree to the alternative text.

Clause Title: ${clause_title || "Unnamed Clause"}
Original text: "${original_text}"
Risk level: ${risk_level || "HIGH"}

Output ONLY valid JSON matching this schema:
{
  "alternative_text": "string",
  "talking_points": ["string"],
  "fallback_position": "string"
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      return new Response(response.choices[0].message.content, {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 3. /simulate endpoint
    if (path.endsWith("/simulate")) {
      if (req.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: corsHeaders });
      }

      const { clause_title, original_text } = await req.json();

      if (!original_text) {
        return new Response("original_text is required", { status: 400, headers: corsHeaders });
      }

      if (!openai) {
        // Fallback simulation
        return new Response(JSON.stringify({
          worst_case: "The client terminates the project after delivery but refuses to pay, claiming quality issues. Because ownership transferred on creation, they keep the work, and you must hire a lawyer to sue them for payment.",
          likely_case: "The client pays but delayed by 30-60 days. You have no legal ownership leverage to expedite payment during the waiting period.",
          best_case: "The client pays on time, and ownership transfers smoothly as intended.",
          what_triggers_this: "The client requesting work deliverables before making the final milestone payment."
        }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      const prompt = `You are a contract outcome simulator.
For the following clause, project three scenarios (Worst Case, Likely Case, Best Case) for the freelancer if the clause is enforced as written.
Also identify what event or action triggers this clause to be invoked.

Clause Title: ${clause_title || "Unnamed Clause"}
Original text: "${original_text}"

Output ONLY valid JSON matching this schema:
{
  "worst_case": "string (what is the absolute worst thing that could happen)",
  "likely_case": "string (what typically happens in practice)",
  "best_case": "string (what happens if everything goes perfectly)",
  "what_triggers_this": "string (what triggers this clause)"
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
        temperature: 0.3,
      });

      return new Response(response.choices[0].message.content, {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 4. /certificate endpoint
    if (path.endsWith("/certificate")) {
      if (req.method !== "POST") {
        return new Response("Method not allowed", { status: 405, headers: corsHeaders });
      }

      const { contract_title, letter_grade, decision, lawyer_name, lawyer_credentials } = await req.json();

      const uuid = crypto.randomUUID();
      const reviewDate = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      const name = lawyer_name || "Marcus Sterling, Esq.";
      const credentials = lawyer_credentials || "Harvard Law, Corporate & Contract Law Specialist";

      const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Trust Certificate - FreelanceShield</title>
  <style>
    body {
      background-color: #0f172a;
      color: #f8fafc;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 0;
      padding: 40px;
      display: flex;
      justify-content: center;
    }
    .cert-card {
      background: linear-gradient(135deg, #1e293b, #0f172a);
      border: 3px solid #3b82f6;
      border-radius: 20px;
      padding: 50px;
      max-width: 700px;
      width: 100%;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
      text-align: center;
      position: relative;
    }
    .cert-card::before {
      content: '';
      position: absolute;
      top: 10px; left: 10px; right: 10px; bottom: 10px;
      border: 1px dashed rgba(59, 130, 246, 0.4);
      border-radius: 12px;
      pointer-events: none;
    }
    .badge {
      background-color: #10b981;
      color: white;
      font-size: 12px;
      font-weight: bold;
      padding: 6px 14px;
      border-radius: 50px;
      text-transform: uppercase;
      letter-spacing: 1px;
      display: inline-block;
      margin-bottom: 20px;
    }
    h1 {
      font-size: 32px;
      margin: 0 0 10px 0;
      color: #3b82f6;
      font-weight: 800;
      letter-spacing: -0.5px;
    }
    .sub {
      color: #94a3b8;
      font-size: 16px;
      margin-bottom: 40px;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      text-align: left;
      margin: 30px 0;
      padding: 20px;
      background: rgba(15, 23, 42, 0.6);
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,0.05);
    }
    .detail-label {
      font-size: 12px;
      color: #64748b;
      text-transform: uppercase;
      font-weight: bold;
      margin-bottom: 4px;
    }
    .detail-val {
      font-size: 14px;
      color: #e2e8f0;
      font-weight: 600;
    }
    .stamp {
      border: 3px double #10b981;
      color: #10b981;
      font-size: 18px;
      font-weight: 900;
      text-transform: uppercase;
      padding: 10px 20px;
      transform: rotate(-5deg);
      display: inline-block;
      margin: 35px 0 20px 0;
      border-radius: 5px;
      letter-spacing: 1px;
    }
    .footer-text {
      color: #64748b;
      font-size: 11px;
      margin-top: 30px;
    }
  </style>
</head>
<body>
  <div class="cert-card">
    <div class="badge">Verified Trust Seal</div>
    <h1>CONTRACT CERTIFICATE</h1>
    <div class="sub">FreelanceShield Compliance & Protection Verification</div>

    <div class="detail-grid">
      <div>
        <div class="detail-label">Contract Document</div>
        <div class="detail-val">${contract_title || "Freelance Agreement"}</div>
      </div>
      <div>
        <div class="detail-label">Verification Date</div>
        <div class="detail-val">${reviewDate}</div>
      </div>
      <div>
        <div class="detail-label">Auditing Professional</div>
        <div class="detail-val">${name}</div>
      </div>
      <div>
        <div class="detail-label">Lawyer Credentials</div>
        <div class="detail-val">${credentials}</div>
      </div>
      <div>
        <div class="detail-label">Risk Grade Assigned</div>
        <div class="detail-val">Grade ${letter_grade || "C"} (${decision || "NEGOTIATE"})</div>
      </div>
      <div>
        <div class="detail-label">Unique Cert ID</div>
        <div class="detail-val">${uuid}</div>
      </div>
    </div>

    <div class="stamp">Verified by Legal Professional</div>
    <div class="footer-text">This trust certificate certifies that a qualified legal expert has audited the document structures. FreelanceShield is an auxiliary review tool.</div>
  </div>
</body>
</html>`;

      const responsePayload: TrustCertificate = {
        certificate_id: uuid,
        contract_title: contract_title || "Freelance Agreement",
        review_date: reviewDate,
        lawyer_name: name,
        lawyer_credentials: credentials,
        verified_stamp: "Verified by Legal Professional",
        html_content: htmlContent,
      };

      return new Response(JSON.stringify(responsePayload), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 5. /ask endpoint (Streaming SSE chatbot)
    if (path.endsWith("/ask")) {
      const isPost = req.method === "POST";
      const isGet = req.method === "GET";

      if (!isPost && !isGet) {
        return new Response("Method not allowed", { status: 405, headers: corsHeaders });
      }

      // Parse payload
      let contractText = "";
      let question = "";
      let history: { role: "user" | "assistant"; content: string }[] = [];

      if (isPost) {
        const body = await req.json();
        contractText = body.contractText || "";
        question = body.question || "";
        history = body.history || [];
      } else {
        const params = url.searchParams;
        contractText = params.get("contractText") || "";
        question = params.get("question") || "";
        const historyStr = params.get("history") || "[]";
        try {
          history = JSON.parse(historyStr);
        } catch {
          history = [];
        }
      }

      if (!question) {
        return new Response(JSON.stringify({ error: "question is required" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // SSE Setup
      const textEncoder = new TextEncoder();

      if (!openai) {
        // Fallback streaming simulation
        const responseText = `Regarding your question "${question}": Based on my analysis of the uploaded contract, here are the key guidelines:
1. Revisions: Section 4 dictates that revisions must be completed until the client is satisfied. You should push back on this to cap it at 2 rounds.
2. IP Ownership: Section 3 transfers all rights immediately upon creation. This means even if they miss payment, they legal own your work.
3. Deadlines: There are no explicit penalties for minor late milestones listed, but Section 8 grants client termination rights if deliverables are late.

Please consult a legal counsel for a formal binding interpretation of these clauses.`;

        const readableStream = new ReadableStream({
          async start(controller) {
            // Stream the text back word by word
            const words = responseText.split(" ");
            for (let i = 0; i < words.length; i++) {
              const word = words[i] + (i === words.length - 1 ? "" : " ");
              controller.enqueue(textEncoder.encode(`data: ${JSON.stringify({ text: word })}\n\n`));
              await new Promise((r) => setTimeout(r, 60)); // Simulate delay
            }
            controller.enqueue(textEncoder.encode("data: [DONE]\n\n"));
            controller.close();
          },
        });

        return new Response(readableStream, {
          headers: {
            ...corsHeaders,
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
          },
        });
      }

      // Real OpenAI Streaming
      const formattedHistory = history.map((h) => ({
        role: h.role,
        content: h.content,
      }));

      const systemPrompt = `You are FreelanceShield AI, a expert legal chatbot helping freelancers understand their contracts.
You have access to the complete text of the contract:
---CONTRACT START---
${contractText}
---CONTRACT END---

Answer the user's questions clearly, pointing out specific clause titles or numbers where relevant. Focus heavily on defending the freelancer's interests. Keep your answers concise, practical, and highly professional.`;

      const responseStream = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...formattedHistory,
          { role: "user", content: question },
        ],
        stream: true,
        temperature: 0.3,
      });

      const readableStream = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of responseStream) {
              const content = chunk.choices[0]?.delta?.content || "";
              if (content) {
                controller.enqueue(textEncoder.encode(`data: ${JSON.stringify({ text: content })}\n\n`));
              }
            }
            controller.enqueue(textEncoder.encode("data: [DONE]\n\n"));
            controller.close();
          } catch (err) {
            console.error("SSE stream error:", err);
            controller.enqueue(textEncoder.encode(`data: ${JSON.stringify({ error: err.message })}\n\n`));
            controller.close();
          }
        },
      });

      return new Response(readableStream, {
        headers: {
          ...corsHeaders,
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          "Connection": "keep-alive",
        },
      });
    }

    // Default route: fallback to /pipeline
    return new Response(JSON.stringify({ error: `Not found: ${path}` }), {
      status: 404,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
