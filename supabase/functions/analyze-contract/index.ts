import Anthropic from "npm:@anthropic-ai/sdk@0.27.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SYSTEM_PROMPT = `You are an expert legal counsel specializing in global independent contractor law, freelance protections, and intellectual property rights. Your sole objective is to protect the independent contractor (freelancer) reading this document.

Analyze the provided contract and return a structured JSON response prioritizing the freelancer's financial and legal safety.

Look for the following specific elements:

1. METADATA: Identify Effective Date, End Date, Parties, and Total Compensation/Rates.

2. DELIVERABLES & SCOPE: Summarize exactly what the freelancer is obligated to deliver in simple, concise bullet points.

3. RED FLAGS (Categorize as HIGH, MEDIUM, or LOW risk):
   - HIGH RISK: Broad intellectual property transfers ("Work for Hire" without payment protection), extensive indemnity clauses forcing the freelancer to cover client legal fees, non-compete clauses restricting future work, unlimited revisions.
   - MEDIUM RISK: Long payment windows (Net-60 or Net-90), termination-at-will clauses, missing late-payment fee clauses, unilateral scope changes.
   - LOW RISK: Standard NDA clauses, boilerplate legal venue definitions outside the freelancer's home state/country.

4. NEGOTIATION EMAIL: Draft a polite, highly professional email from the freelancer to the client, proposing specific, balanced modifications to any HIGH or MEDIUM risk clauses found.

Output ONLY valid JSON matching EXACTLY this schema — no markdown, no code blocks, no extra text:
{
  "metadata": { "parties": "", "effective_date": "", "compensation": "" },
  "deliverables": [],
  "red_flags": [ { "clause_title": "", "risk_level": "HIGH", "plain_language_explanation": "", "recommended_fix": "" } ],
  "counter_offer_email": ""
}

risk_level must be one of: "HIGH", "MEDIUM", "LOW" (uppercase).`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { contractText, homeJurisdiction, clientJurisdiction } = await req.json();

    if (!contractText || typeof contractText !== "string" || contractText.trim().length < 20) {
      return new Response(
        JSON.stringify({ error: "contractText is required and must be at least 20 characters." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const apiKey = Deno.env.get("ANTHROPIC_API_KEY");
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: "ANTHROPIC_API_KEY is not configured." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const client = new Anthropic({ apiKey });

    const jurisdictionContext = homeJurisdiction && clientJurisdiction
      ? `\n\nJurisdiction context: The freelancer is based in ${homeJurisdiction}. The client is based in ${clientJurisdiction}. Factor this into your legal analysis, especially for non-compete enforceability and governing law clauses.`
      : "";

    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Analyze this contract and return the JSON analysis:${jurisdictionContext}\n\n---CONTRACT START---\n${contractText}\n---CONTRACT END---`,
        },
      ],
    });

    const rawContent = message.content[0];
    if (rawContent.type !== "text") {
      throw new Error("Unexpected response type from Claude");
    }

    let analysisText = rawContent.text.trim();

    // Strip markdown code fences if present
    if (analysisText.startsWith("```")) {
      analysisText = analysisText.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
    }

    const analysis = JSON.parse(analysisText);

    // Validate required fields
    if (!analysis.metadata || !analysis.deliverables || !analysis.red_flags || !analysis.counter_offer_email) {
      throw new Error("Claude response missing required fields");
    }

    return new Response(JSON.stringify(analysis), {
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
