import {
  contactSchema,
  volunteerSchema,
  partnerSchema,
  reportSchema,
  newsletterSchema,
  receiptRequestSchema,
} from './validators.js';
import { dispatchEmail, isEmailConfigured } from './email.js';

export interface HandlerResult {
  status: number;
  body: Record<string, unknown>;
}

function getMailTargets() {
  const contactTo = process.env.CONTACT_TO_EMAIL || 'info@kicchi.org';
  const safeguardingTo = process.env.SAFEGUARDING_TO_EMAIL || contactTo;
  return { contactTo, safeguardingTo };
}

export function handleHealth(): HandlerResult {
  return {
    status: 200,
    body: { ok: true, emailConfigured: isEmailConfigured() },
  };
}

export async function handleContactSubmission(rawBody: unknown): Promise<HandlerResult> {
  const { contactTo } = getMailTargets();
  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: { ok: false, error: parsed.error.issues[0]?.message || 'Invalid form input.' },
    };
  }
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return { status: 200, body: { ok: true, message: 'Thank you for your message.' } };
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
      return {
        status: 503,
        body: {
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured on the server yet. Please email us directly at ${contactTo} or use the email app button below.`,
        },
      };
    }
    return {
      status: 200,
      body: {
        ok: true,
        mode: result.mode,
        message: 'Thank you. Your message has been received by the KICCHI-Care office.',
      },
    };
  } catch (err) {
    console.error('[contact-email-error]', err instanceof Error ? err.message : 'Unknown error');
    return {
      status: 500,
      body: {
        ok: false,
        recipient: contactTo,
        error: `We could not send your message automatically right now. Please email ${contactTo} directly or try again shortly.`,
      },
    };
  }
}

export async function handleVolunteerSubmission(rawBody: unknown): Promise<HandlerResult> {
  const { contactTo } = getMailTargets();
  const parsed = volunteerSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: { ok: false, error: parsed.error.issues[0]?.message || 'Invalid volunteer form input.' },
    };
  }
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return { status: 200, body: { ok: true, message: 'Application received.' } };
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
      return {
        status: 503,
        body: {
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured on the server yet. Please email your application to ${contactTo} or use the email app button below.`,
        },
      };
    }
    return {
      status: 200,
      body: {
        ok: true,
        mode: result.mode,
        message: 'Thank you for applying to volunteer. Our coordinator will follow up regarding vetting and orientation.',
      },
    };
  } catch (err) {
    console.error('[volunteer-email-error]', err instanceof Error ? err.message : 'Unknown error');
    return {
      status: 500,
      body: {
        ok: false,
        recipient: contactTo,
        error: `Unable to submit your application automatically right now. Please email ${contactTo} directly.`,
      },
    };
  }
}

export async function handlePartnerSubmission(rawBody: unknown): Promise<HandlerResult> {
  const { contactTo } = getMailTargets();
  const parsed = partnerSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: { ok: false, error: parsed.error.issues[0]?.message || 'Invalid partnership input.' },
    };
  }
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return { status: 200, body: { ok: true, message: 'Partnership inquiry received.' } };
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
      return {
        status: 503,
        body: {
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured on the server yet. Please email ${contactTo} directly or use the email app button below.`,
        },
      };
    }
    return {
      status: 200,
      body: {
        ok: true,
        mode: result.mode,
        message: 'Thank you. Our Executive Committee secretariat will review your partnership inquiry.',
      },
    };
  } catch (err) {
    console.error('[partner-email-error]', err instanceof Error ? err.message : 'Unknown error');
    return {
      status: 500,
      body: {
        ok: false,
        recipient: contactTo,
        error: `Unable to submit partnership inquiry automatically right now. Please email ${contactTo} directly.`,
      },
    };
  }
}

export async function handleReportSubmission(rawBody: unknown): Promise<HandlerResult> {
  const { safeguardingTo } = getMailTargets();
  const parsed = reportSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: { ok: false, error: parsed.error.issues[0]?.message || 'Please complete the required fields.' },
    };
  }
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return { status: 200, body: { ok: true, message: 'Your report has been received.' } };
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
      return {
        status: 503,
        body: {
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: safeguardingTo,
          error: `Online safeguarding email delivery is not configured yet. If a child is in immediate danger, call Childline Kenya on 116 or contact ${safeguardingTo} directly.`,
        },
      };
    }
    return {
      status: 200,
      body: {
        ok: true,
        mode: result.mode,
        message:
          'Your concern has been routed confidentially to the designated safeguarding contact. If a child is in immediate danger, please call emergency services or Childline Kenya on 116.',
      },
    };
  } catch (err) {
    console.error('[safeguarding-email-error]', err instanceof Error ? err.message : 'Unknown error');
    return {
      status: 500,
      body: {
        ok: false,
        recipient: safeguardingTo,
        error:
          'We could not transmit this report electronically. If urgent, call emergency services or Childline Kenya on 116 immediately.',
      },
    };
  }
}

export async function handleNewsletterSubmission(rawBody: unknown): Promise<HandlerResult> {
  const { contactTo } = getMailTargets();
  const parsed = newsletterSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: { ok: false, error: parsed.error.issues[0]?.message || 'Please provide a valid email address.' },
    };
  }
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return { status: 200, body: { ok: true, message: 'Subscribed.' } };
  }

  try {
    const result = await dispatchEmail({
      to: contactTo,
      subject: `[KICCHI-Care Newsletter Signup]`,
      text: `New newsletter subscription request: ${parsed.data.email}`,
    });
    if (!result.delivered) {
      return {
        status: 503,
        body: {
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Newsletter email delivery is not configured yet. Please email ${contactTo} to join our mailing list.`,
        },
      };
    }
    return {
      status: 200,
      body: {
        ok: true,
        mode: result.mode,
        message: 'Thank you for subscribing to KICCHI-Care coalition updates.',
      },
    };
  } catch (err) {
    console.error('[newsletter-email-error]', err instanceof Error ? err.message : 'Unknown error');
    return {
      status: 500,
      body: { ok: false, error: 'Unable to subscribe right now. Please try again.' },
    };
  }
}

export async function handleReceiptRequestSubmission(rawBody: unknown): Promise<HandlerResult> {
  const { contactTo } = getMailTargets();
  const parsed = receiptRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      status: 400,
      body: { ok: false, error: parsed.error.issues[0]?.message || 'Please complete the receipt request fields.' },
    };
  }
  if (parsed.data.honeypot && parsed.data.honeypot.trim().length > 0) {
    return { status: 200, body: { ok: true, message: 'Receipt request received.' } };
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
      return {
        status: 503,
        body: {
          ok: false,
          code: 'EMAIL_NOT_CONFIGURED',
          recipient: contactTo,
          error: `Online email delivery is not configured yet. Please email your receipt details to ${contactTo} or use the email app button below.`,
        },
      };
    }
    return {
      status: 200,
      body: {
        ok: true,
        mode: result.mode,
        message: 'Thank you. Your receipt request has been forwarded to the coalition Treasurer.',
      },
    };
  } catch (err) {
    console.error('[receipt-email-error]', err instanceof Error ? err.message : 'Unknown error');
    return {
      status: 500,
      body: {
        ok: false,
        recipient: contactTo,
        error: `Unable to submit receipt request automatically right now. Please email ${contactTo} directly.`,
      },
    };
  }
}
