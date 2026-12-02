import nodemailer from 'nodemailer';

export interface EmailDispatchOptions {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  isSensitiveSafeguarding?: boolean;
}

export interface EmailDispatchResult {
  delivered: boolean;
  mode: 'resend' | 'smtp' | 'preview-buffered';
}

/**
 * Sends form emails via Resend or SMTP when configured in environment variables.
 * In preview mode (without credentials), returns safely without logging PII
 * or sensitive safeguarding payloads to console/public logs.
 */
export async function dispatchEmail(options: EmailDispatchOptions): Promise<EmailDispatchResult> {
  const from =
    process.env.MAIL_FROM ||
    (process.env.SMTP_USER?.trim()
      ? `KICCHI-Care Website <${process.env.SMTP_USER.trim()}>`
      : 'KICCHI-Care Website <noreply@kicchi.org>');
  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (resendKey) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [options.to],
        subject: options.subject,
        text: options.text,
        reply_to: options.replyTo,
      }),
    });

    if (!response.ok) {
      throw new Error(`Email service returned status ${response.status}`);
    }

    return { delivered: true, mode: 'resend' };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || '587');

  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from,
      to: options.to,
      subject: options.subject,
      text: options.text,
      replyTo: options.replyTo,
    });

    return { delivered: true, mode: 'smtp' };
  }

  // Preview mode fallback: never log report details or PII to stdout/public logs
  if (options.isSensitiveSafeguarding) {
    console.info('[safeguarding-dispatch] Safeguarding submission validated in preview mode (payload redacted).');
  }

  return { delivered: false, mode: 'preview-buffered' };
}
