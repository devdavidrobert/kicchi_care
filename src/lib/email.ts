export interface EmailDispatchOptions {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  isSensitiveSafeguarding?: boolean;
}

export interface EmailDispatchResult {
  delivered: boolean;
  mode: 'resend' | 'smtp' | 'not-configured';
}

export function isEmailConfigured(): boolean {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) return true;

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  return Boolean(smtpHost && smtpUser && smtpPass);
}

/**
 * Sends form emails via Resend or SMTP when configured in environment variables.
 * Never logs user PII or sensitive safeguarding payloads to stdout/public logs.
 */
export async function dispatchEmail(options: EmailDispatchOptions): Promise<EmailDispatchResult> {
  const from =
    process.env.MAIL_FROM?.trim() ||
    (process.env.SMTP_USER?.trim()
      ? `KICCHI-Care Website <${process.env.SMTP_USER.trim()}>`
      : 'KICCHI-Care Website <noreply@mail.kicchi.org>');

  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (resendKey) {
    const payload: Record<string, unknown> = {
      from,
      to: [options.to],
      subject: options.subject,
      text: options.text,
    };
    if (options.replyTo?.trim()) {
      payload.reply_to = options.replyTo.trim();
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let providerReason = `status ${response.status}`;
      try {
        const errBody = (await response.json()) as { message?: string; name?: string };
        if (errBody?.message) {
          providerReason = `${response.status}: ${errBody.message}`;
        }
      } catch {
        // Ignore JSON parse failures on error body
      }
      throw new Error(`Resend API error (${providerReason})`);
    }

    return { delivered: true, mode: 'resend' };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || '587');

  if (smtpHost && smtpUser && smtpPass) {
    const nodemailerModule = await import('nodemailer');
    const nodemailer = nodemailerModule.default ?? nodemailerModule;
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
      replyTo: options.replyTo?.trim() || undefined,
    });

    return { delivered: true, mode: 'smtp' };
  }

  if (options.isSensitiveSafeguarding) {
    console.info('[safeguarding-dispatch] Safeguarding submission received while email provider is unconfigured (payload redacted).');
  }

  return { delivered: false, mode: 'not-configured' };
}
