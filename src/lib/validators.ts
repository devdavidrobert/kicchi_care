import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  subject: z.string().trim().min(2, 'Please enter a subject').max(160),
  message: z.string().trim().min(10, 'Please share a brief message (at least 10 characters)').max(3000),
  honeypot: z.string().max(100).optional(),
});

export const volunteerSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  phone: z.string().trim().min(7, 'Please enter a valid phone number').max(40),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  skills: z.string().trim().min(3, 'Please describe your relevant skills or background').max(500),
  availability: z.string().trim().min(2, 'Please indicate your availability').max(200),
  motivation: z.string().trim().min(10, 'Please share why you would like to volunteer').max(2000),
  safeguardingAcknowledged: z.literal(true, {
    message: 'Please acknowledge the safeguarding vetting and training requirement.',
  }),
  honeypot: z.string().max(100).optional(),
});

export const partnerSchema = z.object({
  organisationName: z.string().trim().min(2, 'Please enter your organisation name').max(160),
  organisationType: z.enum(['Church / Faith Group', 'School', 'NGO / CBO', 'Business', 'Government / Health']),
  contactPerson: z.string().trim().min(2, 'Please enter a contact person').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  phone: z.string().trim().min(7, 'Please enter a valid phone number').max(40),
  partnershipInterest: z.string().trim().min(10, 'Please describe how you would like to partner').max(2500),
  honeypot: z.string().max(100).optional(),
});

export const reportSchema = z.object({
  whatHappened: z.string().trim().min(15, 'Please provide enough detail so our safeguarding team can act appropriately').max(4000),
  location: z.string().trim().min(2, 'Please enter the area or sub-county').max(200),
  urgency: z.enum(['Immediate danger / urgent', 'Needs prompt follow-up (24–48 hrs)', 'General safeguarding concern']),
  reporterName: z.string().trim().max(120).optional().or(z.literal('')),
  reporterContact: z.string().trim().max(160).optional().or(z.literal('')),
  isAnonymous: z.boolean().default(false),
  honeypot: z.string().max(100).optional(),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address').max(160),
  honeypot: z.string().max(100).optional(),
});

export const receiptRequestSchema = z.object({
  donorName: z.string().trim().min(2, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  frequency: z.enum(['one-off', 'monthly']),
  channel: z.enum(['M-Pesa', 'Bank Transfer']),
  amountKes: z.string().trim().min(1, 'Please enter the approximate amount').max(40),
  referenceCode: z.string().trim().max(80).optional().or(z.literal('')),
  honeypot: z.string().max(100).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type VolunteerInput = z.infer<typeof volunteerSchema>;
export type PartnerInput = z.infer<typeof partnerSchema>;
export type ReportInput = z.infer<typeof reportSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type ReceiptRequestInput = z.infer<typeof receiptRequestSchema>;
