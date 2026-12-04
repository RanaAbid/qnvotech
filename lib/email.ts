import nodemailer from "nodemailer";
import {
  contactCountryLabel,
  contactRegionLabel,
  contactServiceLabel,
} from "@/lib/contact-options";
import type { AuditInput, ConsultationInput, ContactInput } from "@/lib/validations";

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

type MailInput = { to: string; replyTo: string; subject: string; text: string };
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
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}

export async function sendEnquiry(input: ContactInput): Promise<"sent" | "unconfigured" | "failed"> {
  const ownerInbox = process.env.CONTACT_EMAIL?.trim() || "info@qnvotech.com";
  if (!looksLikeEmail(ownerInbox)) return "unconfigured";
  const organization = input.organization ? singleLine(input.organization) : "Not provided";
  const region = contactRegionLabel(input.region);
  const country = contactCountryLabel(input.country);
  const service = contactServiceLabel(input.serviceInterest);
  const safeMessage = input.message.replace(/\0/g, "").replace(/\r\n/g, "\n");
  const text = [
    "New website enquiry",
    "",
    `Name: ${singleLine(input.name)}`,
    `Email: ${singleLine(input.email)}`,
    `Organization: ${organization}`,
    `Region: ${region}`,
    `Country: ${country}`,
    `Service interest: ${service}`,
    "",
    "Message:",
    safeMessage,
    "",
    "Reply to the visitor. The automated from-address is not a contact inbox.",
  ].join("\n");

  const ownerResult = await sendMail({
    to: ownerInbox,
    replyTo: input.email,
    subject: `Website enquiry — ${service}`,
    text,
  });
  if (ownerResult !== "sent") return ownerResult;

  const ackText = [
    `Hi ${singleLine(input.name)},`,
    "",
    "Thanks for contacting QNVO Technologies.",
    "We received your enquiry and will review it soon.",
    "",
    `Service interest: ${service}`,
    `Region / country: ${region} / ${country}`,
    "",
    "If you need to add details, reply to this email.",
    "Public contact: info@qnvotech.com",
    "",
    "— QNVO Technologies",
  ].join("\n");
  void sendMail({
    to: input.email,
    replyTo: ownerInbox,
    subject: "We received your enquiry — QNVO Technologies",
    text: ackText,
  });
  return "sent";
}

export async function sendAuditRequest(input: AuditInput): Promise<"sent" | "unconfigured" | "failed"> {
  const ownerInbox = process.env.CONTACT_EMAIL?.trim() || "info@qnvotech.com";
  if (!looksLikeEmail(ownerInbox)) return "unconfigured";
  const text = [
    "Free website audit request",
    "",
    `Name: ${singleLine(input.name)}`,
    `Email: ${singleLine(input.email)}`,
    `Website: ${singleLine(input.websiteUrl)}`,
    `Biggest problem: ${singleLine(input.biggestProblem)}`,
    "",
    "Reply within 24–48 hours with a short written audit.",
  ].join("\n");

  const ownerResult = await sendMail({
    to: ownerInbox,
    replyTo: input.email,
    subject: "Free website audit request",
    text,
  });
  if (ownerResult !== "sent") return ownerResult;

  const ackText = [
    `Hi ${singleLine(input.name)},`,
    "",
    "Thanks for requesting a free website audit from QNVO Technologies.",
    "We received your form and will reply within 24-48 hours with a short written audit.",
    "",
    `Website: ${singleLine(input.websiteUrl)}`,
    `Biggest problem: ${singleLine(input.biggestProblem)}`,
    "",
    "If you need to add context, reply to this email.",
    "Public contact: info@qnvotech.com",
    "",
    "— QNVO Technologies",
  ].join("\n");
  void sendMail({
    to: input.email,
    replyTo: ownerInbox,
    subject: "Free website audit request received — QNVO Technologies",
    text: ackText,
  });
  return "sent";
}

export async function sendConsultationRequest(
  input: ConsultationInput,
): Promise<"sent" | "unconfigured" | "failed"> {
  const ownerInbox = process.env.CONTACT_EMAIL?.trim() || "info@qnvotech.com";
  if (!looksLikeEmail(ownerInbox)) return "unconfigured";
  const safeMessage = input.message.replace(/\0/g, "").replace(/\r\n/g, "\n");
  const text = [
    "Consultation booking request",
    "",
    `Name: ${singleLine(input.name)}`,
    `Email: ${singleLine(input.email)}`,
    `Service: ${singleLine(input.service)}`,
    `Preferred day/time: ${singleLine(input.preferredSlot)}`,
    "",
    "Message:",
    safeMessage,
    "",
    "Confirm within 24 hours and schedule a 15-minute call.",
  ].join("\n");

  const ownerResult = await sendMail({
    to: ownerInbox,
    replyTo: input.email,
    subject: `Consultation request — ${singleLine(input.service)}`,
    text,
  });
  if (ownerResult !== "sent") return ownerResult;

  const ackText = [
    `Hi ${singleLine(input.name)},`,
    "",
    "Thanks for booking a consultation with QNVO Technologies.",
    "We received your request and will send a confirmation email within 24 hours.",
    "",
    `Service: ${singleLine(input.service)}`,
    `Preferred slot: ${singleLine(input.preferredSlot)}`,
    "",
    "If you need to add details, reply to this email.",
    "Public contact: info@qnvotech.com",
    "",
    "— QNVO Technologies",
  ].join("\n");
  void sendMail({
    to: input.email,
    replyTo: ownerInbox,
    subject: "Consultation request received — QNVO Technologies",
    text: ackText,
  });
  return "sent";
}
