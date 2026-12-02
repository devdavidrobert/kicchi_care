import { handleHealth } from '../src/lib/formHandlers';
import type { ServerlessRequest, ServerlessResponse } from '../src/lib/vercelAdapter';

export default function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }
  const result = handleHealth();
  return res.status(result.status).json(result.body);
}
