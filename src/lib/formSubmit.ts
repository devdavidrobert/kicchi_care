import { siteConfig } from '../content/siteConfig';

export interface ApiFormResponse {
  ok: boolean;
  message?: string;
  error?: string;
  code?: string;
  recipient?: string;
}

export async function postFormJson(url: string, payload: unknown): Promise<ApiFormResponse> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error(
      `The server could not process this form right now. Please email ${siteConfig.email} directly.`
    );
  }

  const data = (await res.json()) as ApiFormResponse;
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `Unable to send right now. Please email ${siteConfig.email}.`);
  }

  return data;
}

export function buildMailtoHref(
  recipient: string,
  subject: string,
  bodyLines: string[]
): string {
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipient}?${params.toString()}`;
}
