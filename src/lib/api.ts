import type {
  PipelineResult,
  NegotiationResult,
  SimulationResult,
  TrustCertificate,
  Clause,
  ChatMessage,
} from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

const HEADERS = {
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

async function postAction<T>(
  action: string,
  body: Record<string, unknown>
): Promise<T> {
  const res = await fetch(
    `${SUPABASE_URL}/functions/v1/analyze-contract?action=${action}`,
    {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    let errMsg = `Request failed (${res.status})`;
    try {
      const parsed = JSON.parse(errText);
      errMsg = parsed.error || errMsg;
    } catch {
      errMsg = errText || errMsg;
    }
    throw new Error(errMsg);
  }

  return (await res.json()) as T;
}

export async function runPipeline(
  contractText: string,
  homeJurisdiction: string,
  clientJurisdiction: string
): Promise<PipelineResult> {
  return postAction<PipelineResult>('pipeline', {
    contractText,
    homeJurisdiction,
    clientJurisdiction,
  });
}

export async function negotiateClause(
  clause: Clause,
  contractText: string
): Promise<NegotiationResult> {
  return postAction<NegotiationResult>('negotiate', {
    clause,
    contractText,
  });
}

export async function simulateClause(
  clause: Clause,
  contractText: string
): Promise<SimulationResult> {
  return postAction<SimulationResult>('simulate', {
    clause,
    contractText,
  });
}

export async function generateCertificate(params: {
  contractTitle: string;
  reviewDate: string;
  lawyerName: string;
  lawyerCredentials: string;
  riskGrade: string;
}): Promise<TrustCertificate> {
  return postAction<TrustCertificate>('certificate', params);
}

export async function streamChat(
  contractText: string,
  contractType: string,
  messages: ChatMessage[],
  onToken: (token: string) => void,
  signal?: AbortSignal
): Promise<void> {
  const res = await fetch(
    `${SUPABASE_URL}/functions/v1/analyze-contract?action=ask`,
    {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ contractText, contractType, messages }),
      signal,
    }
  );

  if (!res.ok) {
    throw new Error(`Chat failed (${res.status})`);
  }

  if (!res.body) throw new Error('No response stream.');

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    onToken(decoder.decode(value, { stream: true }));
  }
}
