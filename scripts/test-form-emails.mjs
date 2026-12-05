import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";
import { createRequire } from "node:module";

const root = process.cwd();

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env) || process.env[key] === "") process.env[key] = value;
  }
}

loadEnvFile(path.join(root, ".env"));
loadEnvFile(path.join(root, ".env.local"));

const host = process.env.MAIL_HOST?.trim();
const user = process.env.MAIL_USERNAME?.trim();
const pass = process.env.MAIL_PASSWORD;
const port = Number(process.env.MAIL_PORT?.trim() || 465);
const encryption = (process.env.MAIL_ENCRYPTION?.trim() || (port === 465 ? "ssl" : "tls")).toLowerCase();
const fromAddress = process.env.MAIL_FROM_ADDRESS?.trim() || user;
const fromName = process.env.MAIL_FROM_NAME?.trim() || "QNVO Technologies";
const ownerInbox = process.env.CONTACT_EMAIL?.trim() || "info@qnvotech.com";

const results = [];

function record(name, ok, detail) {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: ${detail}`);
}

if (!host || !user || !pass) {
  record("smtp-config", false, "MAIL_HOST / MAIL_USERNAME / MAIL_PASSWORD missing");
  console.log(JSON.stringify(results, null, 2));
  process.exit(1);
}

const transport = nodemailer.createTransport({
  host,
  port,
  secure: encryption === "ssl",
  requireTLS: encryption === "tls" || encryption === "starttls",
  auth: { user, pass },
  connectionTimeout: 12000,
  greetingTimeout: 12000,
  socketTimeout: 15000,
});

try {
  await transport.verify();
  record("smtp-verify", true, `Connected to ${host}:${port} as ${user}`);
} catch (error) {
  record("smtp-verify", false, error instanceof Error ? error.message : String(error));
  console.log(JSON.stringify(results, null, 2));
  process.exit(1);
}

// Test user mailbox we control (same org). Admin = CONTACT_EMAIL.
const testUser = "support@qnvotech.com";
const stamp = new Date().toISOString();

const forms = [
  {
    key: "contact",
    ownerSubject: `[TEST] Website enquiry — AI agent development (${stamp})`,
    ownerText: [
      "New website enquiry",
      "",
      "Name: Form Test User",
      `Email: ${testUser}`,
      "Organization: QNVO Test",
      "Region: Asia",
      "Country: Pakistan",
      "Service interest: AI agent development",
      "",
      "Message:",
      "Automated dual-email delivery test for the contact form.",
      "",
      "Reply to the visitor. The automated from-address is not a contact inbox.",
    ].join("\n"),
    userSubject: `[TEST] Thank you — we received your enquiry | QNVO Technologies (${stamp})`,
    userText: [
      "Hi Form Test User,",
      "",
      "Thank you for contacting QNVO Technologies.",
      "We received your enquiry and will review it soon.",
      "",
      "Here is a copy of what you submitted:",
      "Name: Form Test User",
      `Email: ${testUser}`,
      "Organization: QNVO Test",
      "Region: Asia",
      "Country: Pakistan",
      "Service interest: AI agent development",
      "",
      "Message:",
      "Automated dual-email delivery test for the contact form.",
      "",
      "— QNVO Technologies",
    ].join("\n"),
  },
  {
    key: "audit",
    ownerSubject: `[TEST] Free website audit request (${stamp})`,
    ownerText: [
      "Free website audit request",
      "",
      "Name: Form Test User",
      `Email: ${testUser}`,
      "Website: https://qnvotech.com/",
      "Biggest problem: Slow site / Core Web Vitals",
      "",
      "Reply within 24–48 hours with a short written audit.",
    ].join("\n"),
    userSubject: `[TEST] Thank you — free website audit request received | QNVO Technologies (${stamp})`,
    userText: [
      "Hi Form Test User,",
      "",
      "Thank you for requesting a free website audit from QNVO Technologies.",
      "We received your request and will reply within 24–48 hours with a short written audit.",
      "",
      "Here is a copy of what you submitted:",
      "Name: Form Test User",
      `Email: ${testUser}`,
      "Website: https://qnvotech.com/",
      "Biggest problem: Slow site / Core Web Vitals",
      "",
      "— QNVO Technologies",
    ].join("\n"),
  },
  {
    key: "consultation",
    ownerSubject: `[TEST] Consultation request — Web development (${stamp})`,
    ownerText: [
      "Consultation booking request",
      "",
      "Name: Form Test User",
      `Email: ${testUser}`,
      "Service: Web development",
      "Preferred day/time: Tuesday afternoon PKT",
      "",
      "Message:",
      "Automated dual-email delivery test for the consultation form.",
      "",
      "Confirm within 24 hours and schedule a 15-minute call.",
    ].join("\n"),
    userSubject: `[TEST] Thank you — consultation request received | QNVO Technologies (${stamp})`,
    userText: [
      "Hi Form Test User,",
      "",
      "Thank you for booking a consultation with QNVO Technologies.",
      "We received your request and will email you within 24 hours to confirm the slot.",
      "",
      "Here is a copy of what you submitted:",
      "Name: Form Test User",
      `Email: ${testUser}`,
      "Service: Web development",
      "Preferred day/time: Tuesday afternoon PKT",
      "",
      "Message:",
      "Automated dual-email delivery test for the consultation form.",
      "",
      "— QNVO Technologies",
    ].join("\n"),
  },
];

for (const form of forms) {
  try {
    await transport.sendMail({
      from: { name: fromName, address: fromAddress },
      to: ownerInbox,
      replyTo: testUser,
      subject: form.ownerSubject,
      text: form.ownerText,
    });
    record(`${form.key}-admin`, true, `sent to ${ownerInbox}`);
  } catch (error) {
    record(`${form.key}-admin`, false, error instanceof Error ? error.message : String(error));
    continue;
  }

  try {
    await transport.sendMail({
      from: { name: fromName, address: fromAddress },
      to: testUser,
      replyTo: ownerInbox,
      subject: form.userSubject,
      text: form.userText,
    });
    record(`${form.key}-user`, true, `sent to ${testUser}`);
  } catch (error) {
    record(`${form.key}-user`, false, error instanceof Error ? error.message : String(error));
  }
}

const failed = results.filter((item) => !item.ok);
console.log("\nSUMMARY");
for (const item of results) console.log(`- ${item.name}: ${item.ok ? "PASS" : "FAIL"} (${item.detail})`);
process.exit(failed.length ? 1 : 0);
