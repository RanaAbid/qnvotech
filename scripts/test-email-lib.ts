import fs from "node:fs";
import path from "node:path";

function loadEnvFile(filePath: string) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env) || process.env[key] === "") process.env[key] = value;
  }
}

async function main() {
  loadEnvFile(path.join(process.cwd(), ".env"));
  loadEnvFile(path.join(process.cwd(), ".env.local"));

  const { sendEnquiry, sendAuditRequest, sendConsultationRequest } = await import("../lib/email");
  const stamp = new Date().toISOString();
  const userEmail = "support@qnvotech.com";

  const contact = await sendEnquiry({
    name: "Lib Test User",
    email: userEmail,
    organization: "QNVO Lib Test",
    region: "asia",
    country: "Pakistan",
    serviceInterest: "ai-agent-development",
    message: `Library-level dual email test for contact form at ${stamp}. Enough characters for validation.`,
    companyWebsite: "",
    turnstileToken: "",
  });
  console.log("sendEnquiry =>", contact);

  const audit = await sendAuditRequest({
    name: "Lib Test User",
    email: userEmail,
    websiteUrl: "https://qnvotech.com/",
    biggestProblem: "slow-site",
    companyWebsite: "",
    turnstileToken: "",
  });
  console.log("sendAuditRequest =>", audit);

  const consult = await sendConsultationRequest({
    name: "Lib Test User",
    email: userEmail,
    service: "web-development",
    preferredSlot: "Wednesday morning PKT",
    message: `Library-level dual email test for consultation form at ${stamp}.`,
    companyWebsite: "",
    turnstileToken: "",
  });
  console.log("sendConsultationRequest =>", consult);

  const failed = [contact, audit, consult].filter((result) => result !== "sent");
  process.exit(failed.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
