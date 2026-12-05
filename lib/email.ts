import nodemailer from "nodemailer";
import {
  contactCountryLabel,
  contactRegionLabel,
  contactServiceLabel,
} from "@/lib/contact-options";
import { auditProblems, consultationServices } from "@/content/leads";
import { renderBrandedEmailHtml, renderBrandedEmailText } from "@/lib/email-templates";
import { loadEnvFiles } from "@/lib/load-env";
import { absoluteUrl, publicEmail } from "@/lib/site";
import type { AuditInput, ConsultationInput, ContactInput } from "@/lib/validations";

loadEnvFiles();

function singleLine(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

/** Resend "Name <email@domain>" or bare address. */
function looksLikeFromAddress(value: string): boolean {
  const bare = value.match(/<([^>]+)>$/)?.[1]?.trim() ?? value.trim();
  return looksLikeEmail(bare);
}

function auditProblemLabel(value: string): string {
  return auditProblems.find((item) => item.value === value)?.label ?? singleLine(value);
}

function consultationServiceLabel(value: string): string {
  return consultationServices.find((item) => item.value === value)?.label ?? singleLine(value);
}

type MailInput = { to: string; replyTo: string; subject: string; text: string; html: string };
type MailResult = "sent" | "unconfigured" | "failed";

/** Prefer the site's own SMTP mailbox (MAIL_* vars); fall back to Resend if SMTP is not set. */
async function sendMail(input: MailInput): Promise<MailResult> {
  const smtp = await sendSmtpMail(input);
  if (smtp !== "unconfigured") return smtp;
  return sendResendMail(input);
}

async function sendSmtpMail(input: MailInput): Promise<MailResult> {
  const host = process.env.MAIL_HOST?.trim();
  const user = process.env.MAIL_USERNAME?.trim();
  const pass = process.env.MAIL_PASSWORD;
  if (!host || !user || !pass) return "unconfigured";

  const port = Number(process.env.MAIL_PORT?.trim() || 465);
  const encryption = (process.env.MAIL_ENCRYPTION?.trim() || (port === 465 ? "ssl" : "tls")).toLowerCase();
  const fromAddress = process.env.MAIL_FROM_ADDRESS?.trim() || user;
  // Laravel-style "${APP_NAME}" is not expanded here (or expands to nothing), so fall back to the company name.
  const rawName = singleLine(process.env.MAIL_FROM_NAME?.trim() || "");
  const fromName = rawName && !rawName.includes("${") ? rawName : "QNVO Technologies";
  if (!looksLikeEmail(input.to) || !looksLikeEmail(fromAddress) || !Number.isInteger(port)) return "unconfigured";

  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      // ssl = implicit TLS (465); tls/starttls = upgrade after connect (587).
      secure: encryption === "ssl",
      requireTLS: encryption === "tls" || encryption === "starttls",
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
    await transport.sendMail({
      from: { name: fromName, address: fromAddress },
      to: input.to,
      replyTo: input.replyTo,
      subject: singleLine(input.subject),
      text: input.text,
      html: input.html,
    });
    return "sent";
  } catch (error) {
    console.error("SMTP send failed:", error instanceof Error ? error.message : error);
    return "failed";
  }
}

async function sendResendMail(input: MailInput): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) return "unconfigured";
  if (!looksLikeEmail(input.to) || !looksLikeFromAddress(from)) return "unconfigured";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        reply_to: input.replyTo,
        subject: input.subject,
        text: input.text,
        html: input.html,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

function ownerInbox(): string | null {
  const inbox = process.env.CONTACT_EMAIL?.trim() || publicEmail;
  return looksLikeEmail(inbox) ? inbox : null;
}

function brandedMail(args: {
  to: string;
  replyTo: string;
  subject: string;
  preview: string;
  eyebrow: string;
  title: string;
  intro: string;
  fields: { label: string; value: string }[];
  messageLabel?: string;
  message?: string;
  note?: string;
  ctaLabel?: string;
  ctaHref?: string;
  footerNote?: string;
  tone: "user" | "admin";
}): MailInput {
  const template = {
    preview: args.preview,
    eyebrow: args.eyebrow,
    title: args.title,
    intro: args.intro,
    fields: args.fields,
    messageLabel: args.messageLabel,
    message: args.message,
    note: args.note,
    ctaLabel: args.ctaLabel,
    ctaHref: args.ctaHref,
    footerNote: args.footerNote,
    tone: args.tone,
  };
  return {
    to: args.to,
    replyTo: args.replyTo,
    subject: args.subject,
    text: renderBrandedEmailText(template),
    html: renderBrandedEmailHtml(template),
  };
}

/**
 * Owner mail is authoritative. User thank-you is awaited so serverless hosts
 * do not freeze the process before the second send completes.
 */
async function sendOwnerThenUserAck(owner: MailInput, user: MailInput): Promise<MailResult> {
  const ownerResult = await sendMail(owner);
  if (ownerResult !== "sent") return ownerResult;

  const userResult = await sendMail(user);
  if (userResult !== "sent") {
    console.error("User acknowledgment email failed after owner delivery:", userResult);
    return "failed";
  }
  return "sent";
}

export async function sendEnquiry(input: ContactInput): Promise<"sent" | "unconfigured" | "failed"> {
  const inbox = ownerInbox();
  if (!inbox) return "unconfigured";

  const organization = input.organization ? singleLine(input.organization) : "Not provided";
  const region = contactRegionLabel(input.region);
  const country = contactCountryLabel(input.country);
  const service = contactServiceLabel(input.serviceInterest);
  const safeMessage = input.message.replace(/\0/g, "").replace(/\r\n/g, "\n");
  const name = singleLine(input.name);
  const email = singleLine(input.email);
  const fields = [
    { label: "Name", value: name },
    { label: "Email", value: email },
    { label: "Organization", value: organization },
    { label: "Region", value: region },
    { label: "Country", value: country },
    { label: "Service interest", value: service },
  ];

  return sendOwnerThenUserAck(
    brandedMail({
      to: inbox,
      replyTo: email,
      subject: `Website enquiry — ${service}`,
      preview: `New enquiry from ${name} about ${service}.`,
      eyebrow: "New lead",
      title: "Website enquiry received",
      intro: "A visitor submitted the contact form on qnvotech.com. Reply to this email to reach them directly.",
      fields,
      messageLabel: "Message",
      message: safeMessage,
      note: "Reply to the visitor. The automated from-address is not a contact inbox.",
      ctaLabel: "Open contact page",
      ctaHref: absoluteUrl("/contact/"),
      footerNote: `Lead routed to ${inbox}.`,
      tone: "admin",
    }),
    brandedMail({
      to: email,
      replyTo: inbox,
      subject: "Thank you — we received your enquiry | QNVO Technologies",
      preview: "Thank you for contacting QNVO Technologies. We received your enquiry.",
      eyebrow: "Thank you",
      title: `Thanks, ${name}`,
      intro: "We received your enquiry and will review it soon. Here is a copy of what you submitted.",
      fields,
      messageLabel: "Your message",
      message: safeMessage,
      note: "If you need to add details, reply to this email.",
      ctaLabel: "Explore our services",
      ctaHref: absoluteUrl("/services/"),
      footerNote: `Public contact: ${publicEmail}`,
      tone: "user",
    }),
  );
}

export async function sendAuditRequest(input: AuditInput): Promise<"sent" | "unconfigured" | "failed"> {
  const inbox = ownerInbox();
  if (!inbox) return "unconfigured";

  const name = singleLine(input.name);
  const email = singleLine(input.email);
  const website = singleLine(input.websiteUrl);
  const problem = auditProblemLabel(input.biggestProblem);
  const fields = [
    { label: "Name", value: name },
    { label: "Email", value: email },
    { label: "Website", value: website },
    { label: "Biggest problem", value: problem },
  ];

  return sendOwnerThenUserAck(
    brandedMail({
      to: inbox,
      replyTo: email,
      subject: "Free website audit request",
      preview: `Audit request from ${name} for ${website}.`,
      eyebrow: "Free audit",
      title: "Website audit request",
      intro: "A visitor requested a free website audit. Reply within 24–48 hours with a short written audit.",
      fields,
      note: "Reply to the visitor to deliver the written audit.",
      ctaLabel: "Open audit page",
      ctaHref: absoluteUrl("/free-website-audit/"),
      footerNote: `Lead routed to ${inbox}.`,
      tone: "admin",
    }),
    brandedMail({
      to: email,
      replyTo: inbox,
      subject: "Thank you — free website audit request received | QNVO Technologies",
      preview: "Thank you for requesting a free website audit. We will reply within 24–48 hours.",
      eyebrow: "Audit received",
      title: `Thanks, ${name}`,
      intro: "We received your free website audit request and will reply within 24–48 hours with a short written audit.",
      fields,
      note: "If you need to add context, reply to this email.",
      ctaLabel: "Book a consultation",
      ctaHref: absoluteUrl("/book-consultation/"),
      footerNote: `Public contact: ${publicEmail}`,
      tone: "user",
    }),
  );
}

export async function sendConsultationRequest(
  input: ConsultationInput,
): Promise<"sent" | "unconfigured" | "failed"> {
  const inbox = ownerInbox();
  if (!inbox) return "unconfigured";

  const name = singleLine(input.name);
  const email = singleLine(input.email);
  const service = consultationServiceLabel(input.service);
  const preferredSlot = singleLine(input.preferredSlot);
  const safeMessage = input.message.replace(/\0/g, "").replace(/\r\n/g, "\n");
  const fields = [
    { label: "Name", value: name },
    { label: "Email", value: email },
    { label: "Service", value: service },
    { label: "Preferred day / time", value: preferredSlot },
  ];

  return sendOwnerThenUserAck(
    brandedMail({
      to: inbox,
      replyTo: email,
      subject: `Consultation request — ${service}`,
      preview: `Consultation request from ${name} for ${service}.`,
      eyebrow: "Consultation",
      title: "Consultation booking request",
      intro: "A visitor requested a consultation. Confirm within 24 hours and schedule a 15-minute call.",
      fields,
      messageLabel: "Message",
      message: safeMessage,
      note: "Reply to the visitor to lock the preferred slot.",
      ctaLabel: "Open consultation page",
      ctaHref: absoluteUrl("/book-consultation/"),
      footerNote: `Lead routed to ${inbox}.`,
      tone: "admin",
    }),
    brandedMail({
      to: email,
      replyTo: inbox,
      subject: "Thank you — consultation request received | QNVO Technologies",
      preview: "Thank you for booking a consultation. We will confirm your slot within 24 hours.",
      eyebrow: "Request received",
      title: `Thanks, ${name}`,
      intro: "We received your consultation request and will email you within 24 hours to confirm the slot.",
      fields,
      messageLabel: "Your message",
      message: safeMessage,
      note: "If you need to add details, reply to this email.",
      ctaLabel: "Prefer a free audit?",
      ctaHref: absoluteUrl("/free-website-audit/"),
      footerNote: `Public contact: ${publicEmail}`,
      tone: "user",
    }),
  );
}
