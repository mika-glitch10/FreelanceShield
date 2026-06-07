import type { AnalysisResult } from '../types';
import { mockAnalysis } from '../data/mockData';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export async function analyzeContract(
  contractText: string,
  homeJurisdiction: string,
  clientJurisdiction: string
): Promise<AnalysisResult> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/analyze-contract`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ contractText, homeJurisdiction, clientJurisdiction }),
    });

    if (!res.ok) {
      console.warn('Edge function returned non-OK, falling back to mock data');
      return mockAnalysis;
    }

    const data = await res.json();

    if (data.error) {
      console.warn('Edge function error, falling back to mock data:', data.error);
      return mockAnalysis;
    }

    return data as AnalysisResult;
  } catch (err) {
    console.warn('Edge function unreachable, falling back to mock data:', err);
    return mockAnalysis;
  }
}
