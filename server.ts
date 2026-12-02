import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  handleContactSubmission,
  handleHealth,
  handleNewsletterSubmission,
  handlePartnerSubmission,
  handleReceiptRequestSubmission,
  handleReportSubmission,
  handleVolunteerSubmission,
} from './src/lib/formHandlers.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Simple in-memory sliding-window rate limiter per IP + route bucket
const rateBuckets = new Map<string, number[]>();

function createRateLimiter(bucketName: string, maxRequests: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${bucketName}:${ip}`;
    const now = Date.now();
    const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < windowMs);

    if (timestamps.length >= maxRequests) {
      return res.status(429).json({
        ok: false,
        error: 'Too many submissions in a short time. Please wait a few minutes and try again.',
      });
    }

    timestamps.push(now);
    rateBuckets.set(key, timestamps);
    next();
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  const standardLimiter = createRateLimiter('forms', 12, 10 * 60 * 1000);
  const safeguardingLimiter = createRateLimiter('report', 6, 15 * 60 * 1000);

  app.get('/api/health', (_req: Request, res: Response) => {
    const result = handleHealth();
    res.status(result.status).json(result.body);
  });

  app.post('/api/contact', standardLimiter, async (req: Request, res: Response) => {
    const result = await handleContactSubmission(req.body);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/volunteer', standardLimiter, async (req: Request, res: Response) => {
    const result = await handleVolunteerSubmission(req.body);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/partner', standardLimiter, async (req: Request, res: Response) => {
    const result = await handlePartnerSubmission(req.body);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/report', safeguardingLimiter, async (req: Request, res: Response) => {
    const result = await handleReportSubmission(req.body);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/newsletter', standardLimiter, async (req: Request, res: Response) => {
    const result = await handleNewsletterSubmission(req.body);
    return res.status(result.status).json(result.body);
  });

  app.post('/api/receipt-request', standardLimiter, async (req: Request, res: Response) => {
    const result = await handleReceiptRequestSubmission(req.body);
    return res.status(result.status).json(result.body);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KICCHI-Care server listening on http://localhost:${PORT}`);
  });
}

startServer();
