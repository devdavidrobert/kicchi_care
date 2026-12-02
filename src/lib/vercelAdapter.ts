import type { HandlerResult } from './formHandlers';

export interface ServerlessRequest {
  method?: string;
  body?: unknown;
}

export interface ServerlessResponse {
  status: (code: number) => ServerlessResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

function parseBody(body: unknown): unknown {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  return body ?? {};
}

export function createVercelPostHandler(
  handler: (body: unknown) => Promise<HandlerResult>
) {
  return async function vercelHandler(req: ServerlessRequest, res: ServerlessResponse) {
    if (req.method === 'OPTIONS') {
      res.setHeader('Allow', 'POST, OPTIONS');
      return res.status(204).end();
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ ok: false, error: 'Method not allowed.' });
    }

    const result = await handler(parseBody(req.body));
    return res.status(result.status).json(result.body);
  };
}
