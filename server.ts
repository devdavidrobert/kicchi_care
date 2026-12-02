import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  contactSchema,
  volunteerSchema,
  partnerSchema,
  reportSchema,
  newsletterSchema,
  receiptRequestSchema,
} from './src/lib/validators';
import { dispatchEmail, isEmailConfigured } from './src/lib/email';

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

  const contactTo = process.env.CONTACT_TO_EMAIL || 'info@kicchi.org';
  const safeguardingTo = process.env.SAFEGUARDING_TO_EMAIL || contactTo;

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, emailConfigured: isEmailConfigured() });
  });

  app.post('/api/contact', standardLimiter, async (req: Request, res: Response) => {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid form input.' });
    }
    if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
      return res.status(200).json({ ok: true, message: 'Thank you for your message.' });
    }

    try {
      const result = await dispatchEmail({
        to: contactTo,
        replyTo: parsed.data.email,
        subject: `[KICCHI-Care Contact] ${parsed.data.subject}`,
        text: [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Phone: ${parsed.data.phone || 'Not provided'}`,
          `Subject: ${parsed.data.subject}`,
          '',
          parsed.data.message,
        ].join('\n'),
      });
      if (!result.delivered) {
        return res.status(503).json({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured on the server yet. Please email us directly at ${contactTo} or use the email app button below.`,
        });
      }
      return res.status(200).json({
        ok: true,
        mode: result.mode,
        message: 'Thank you. Your message has been received by the KICCHI-Care office.',
      });
    } catch (err) {
      console.error('[contact-email-error]', err instanceof Error ? err.message : 'Unknown error');
      return res.status(500).json({
        ok: false,
        recipient: contactTo,
        error: `We could not send your message automatically right now. Please email ${contactTo} directly or try again shortly.`,
      });
    }
  });

  app.post('/api/volunteer', standardLimiter, async (req: Request, res: Response) => {
    const parsed = volunteerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid volunteer form input.' });
    }
    if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
      return res.status(200).json({ ok: true, message: 'Application received.' });
    }

    try {
      const result = await dispatchEmail({
        to: contactTo,
        replyTo: parsed.data.email,
        subject: `[KICCHI-Care Volunteer Application] ${parsed.data.name}`,
        text: [
          `Applicant: ${parsed.data.name}`,
          `Phone: ${parsed.data.phone}`,
          `Email: ${parsed.data.email}`,
          `Availability: ${parsed.data.availability}`,
          `Safeguarding Vetting Acknowledged: Yes`,
          '',
          `Skills:`,
          parsed.data.skills,
          '',
          `Motivation:`,
          parsed.data.motivation,
        ].join('\n'),
      });
      if (!result.delivered) {
        return res.status(503).json({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured on the server yet. Please email your application to ${contactTo} or use the email app button below.`,
        });
      }
      return res.status(200).json({
        ok: true,
        mode: result.mode,
        message: 'Thank you for applying to volunteer. Our coordinator will follow up regarding vetting and orientation.',
      });
    } catch (err) {
      console.error('[volunteer-email-error]', err instanceof Error ? err.message : 'Unknown error');
      return res.status(500).json({
        ok: false,
        recipient: contactTo,
        error: `Unable to submit your application automatically right now. Please email ${contactTo} directly.`,
      });
    }
  });

  app.post('/api/partner', standardLimiter, async (req: Request, res: Response) => {
    const parsed = partnerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid partnership input.' });
    }
    if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
      return res.status(200).json({ ok: true, message: 'Partnership inquiry received.' });
    }

    try {
      const result = await dispatchEmail({
        to: contactTo,
        replyTo: parsed.data.email,
        subject: `[KICCHI-Care Partnership] ${parsed.data.organisationName}`,
        text: [
          `Organisation: ${parsed.data.organisationName}`,
          `Type: ${parsed.data.organisationType}`,
          `Contact Person: ${parsed.data.contactPerson}`,
          `Email: ${parsed.data.email}`,
          `Phone: ${parsed.data.phone}`,
          '',
          `Partnership Interest:`,
          parsed.data.partnershipInterest,
        ].join('\n'),
      });
      if (!result.delivered) {
        return res.status(503).json({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured on the server yet. Please email ${contactTo} directly or use the email app button below.`,
        });
      }
      return res.status(200).json({
        ok: true,
        mode: result.mode,
        message: 'Thank you. Our Executive Committee secretariat will review your partnership inquiry.',
      });
    } catch (err) {
      console.error('[partner-email-error]', err instanceof Error ? err.message : 'Unknown error');
      return res.status(500).json({
        ok: false,
        recipient: contactTo,
        error: `Unable to submit partnership inquiry automatically right now. Please email ${contactTo} directly.`,
      });
    }
  });

  app.post('/api/report', safeguardingLimiter, async (req: Request, res: Response) => {
    const parsed = reportSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message || 'Please complete the required fields.' });
    }
    if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
      return res.status(200).json({ ok: true, message: 'Your report has been received.' });
    }

    try {
      const result = await dispatchEmail({
        to: safeguardingTo,
        subject: `[URGENT SAFEGUARDING REPORT] ${parsed.data.urgency} — ${parsed.data.location}`,
        isSensitiveSafeguarding: true,
        text: [
          `Urgency: ${parsed.data.urgency}`,
          `Location / Sub-County: ${parsed.data.location}`,
          `Submitted Anonymously: ${parsed.data.isAnonymous ? 'Yes' : 'No'}`,
          `Reporter Name: ${parsed.data.isAnonymous ? 'Anonymous' : parsed.data.reporterName || 'Not provided'}`,
          `Reporter Contact: ${parsed.data.isAnonymous ? 'Anonymous' : parsed.data.reporterContact || 'Not provided'}`,
          '',
          `Details:`,
          parsed.data.whatHappened,
        ].join('\n'),
      });
      if (!result.delivered) {
        return res.status(503).json({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: safeguardingTo,
          error: `Online safeguarding email delivery is not configured yet. If a child is in immediate danger, call Childline Kenya on 116 or contact ${safeguardingTo} directly.`,
        });
      }
      return res.status(200).json({
        ok: true,
        mode: result.mode,
        message:
          'Your concern has been routed confidentially to the designated safeguarding contact. If a child is in immediate danger, please call emergency services or Childline Kenya on 116.',
      });
    } catch (err) {
      console.error('[safeguarding-email-error]', err instanceof Error ? err.message : 'Unknown error');
      return res.status(500).json({
        ok: false,
        recipient: safeguardingTo,
        error: 'We could not transmit this report electronically. If urgent, call emergency services or Childline Kenya on 116 immediately.',
      });
    }
  });

  app.post('/api/newsletter', standardLimiter, async (req: Request, res: Response) => {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message || 'Please provide a valid email address.' });
    }
    if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
      return res.status(200).json({ ok: true, message: 'Subscribed.' });
    }

    try {
      const result = await dispatchEmail({
        to: contactTo,
        subject: `[KICCHI-Care Newsletter Signup]`,
        text: `New newsletter subscription request: ${parsed.data.email}`,
      });
      if (!result.delivered) {
        return res.status(503).json({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Newsletter email delivery is not configured yet. Please email ${contactTo} to join our mailing list.`,
        });
      }
      return res.status(200).json({
        ok: true,
        mode: result.mode,
        message: 'Thank you for subscribing to KICCHI-Care coalition updates.',
      });
    } catch (err) {
      console.error('[newsletter-email-error]', err instanceof Error ? err.message : 'Unknown error');
      return res.status(500).json({ ok: false, error: 'Unable to subscribe right now. Please try again.' });
    }
  });

  app.post('/api/receipt-request', standardLimiter, async (req: Request, res: Response) => {
    const parsed = receiptRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ ok: false, error: parsed.error.issues[0]?.message || 'Please complete the receipt request fields.' });
    }
    if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
      return res.status(200).json({ ok: true, message: 'Receipt request received.' });
    }

    try {
      const result = await dispatchEmail({
        to: contactTo,
        replyTo: parsed.data.email,
        subject: `[KICCHI-Care Donation Receipt Request] ${parsed.data.donorName}`,
        text: [
          `Donor Name: ${parsed.data.donorName}`,
          `Email: ${parsed.data.email}`,
          `Frequency: ${parsed.data.frequency}`,
          `Channel: ${parsed.data.channel}`,
          `Amount (KES): ${parsed.data.amountKes}`,
          `Reference / M-Pesa Code: ${parsed.data.referenceCode || 'Not provided'}`,
        ].join('\n'),
      });
      if (!result.delivered) {
        return res.status(503).json({
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured yet. Please email your receipt details to ${contactTo} or use the email app button below.`,
        });
      }
      return res.status(200).json({
        ok: true,
        mode: result.mode,
        message: 'Thank you. Your receipt request has been forwarded to the coalition Treasurer.',
      });
    } catch (err) {
      console.error('[receipt-email-error]', err instanceof Error ? err.message : 'Unknown error');
      return res.status(500).json({
        ok: false,
        recipient: contactTo,
        error: `Unable to submit receipt request automatically right now. Please email ${contactTo} directly.`,
      });
    }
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
