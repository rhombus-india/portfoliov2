import type { ResumeResponse } from '../types/resume';

const ResumeApiUrl = import.meta.env.VITE_RESUME_API_URL ?? 'https://nmilumxyrxpkyttstibk.supabase.co/functions/v1/resume-data';

export async function getResumeData(token: string | undefined): Promise<ResumeResponse> {
  if (!token) {
    throw new Error('Resume API token is not configured. Set VITE_RESUME_API_TOKEN in your environment.');
  }

  const response = await fetch(ResumeApiUrl, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to load resume data: ${response.status} ${response.statusText}`);
  }

  return response.json();
}
