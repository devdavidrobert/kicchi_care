import { handleHealth } from '../src/lib/formHandlers.js';
import type { ServerlessRequest, ServerlessResponse } from '../src/lib/vercelAdapter.js';

export default function handler(req: ServerlessRequest, res: ServerlessResponse) {
  try {
    if (req.method === 'OPTIONS') {
      res.setHeader('Allow', 'GET, OPTIONS');
      return res.status(204).end();
    }
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET');
      return res.status(405).json({ ok: false, error: 'Method not allowed.' });
    }
    const result = handleHealth();
    return res.status(result.status).json(result.body);
  } catch (err) {
    console.error('[health-error]', err instanceof Error ? err.message : 'Unknown error');
    return res.status(500).json({ ok: false, error: 'Health check failed.' });
  }
}
