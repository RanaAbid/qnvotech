import { NextResponse } from "next/server";
import { sendAuditRequest } from "@/lib/email";
import { allowLead, clientIp } from "@/lib/rate-limit";
import { reportServerError } from "@/lib/report-error";
import { isAllowedOrigin, verifyTurnstile } from "@/lib/security";
import { auditSchema, fieldErrors } from "@/lib/validations";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const noStore = { "Cache-Control": "no-store" };

function json(body: unknown, status: number, extra?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { ...noStore, ...extra } });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return json({ ok: false, error: "Send the form as JSON." }, 415);
  }
  if (!isAllowedOrigin(request)) {
    return json({ ok: false, error: "The request could not be verified." }, 403);
  }

  const ip = clientIp(request);
  if (!(await allowLead(ip, "audit"))) {
    return json({ ok: false, error: "Too many submissions. Please wait and try again, or email info@qnvotech.com." }, 429, {
      "Retry-After": "3600",
    });
  }

  const raw = await request.text();
  if (raw.length > 8000) {
    return json({ ok: false, error: "The message is too large." }, 413);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "The form could not be read." }, 400);
  }

  const parsed = auditSchema.safeParse(data);
  if (!parsed.success) {
    return json({ ok: false, errors: fieldErrors(parsed.error) }, 400);
  }

  // Honeypot — same success payload as a real submit.
  if ((parsed.data.companyWebsite ?? "").trim() !== "") {
    return json({ ok: true }, 200);
  }

  const turnstile = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (turnstile === "unconfigured") {
    return json({ ok: false, error: "Captcha is not configured — please email info@qnvotech.com" }, 503);
  }
  if (turnstile === "fail") {
    return json({ ok: false, error: "The spam check failed. Try again, or email info@qnvotech.com." }, 400);
  }

  const result = await sendAuditRequest(parsed.data);
  if (result === "sent") return json({ ok: true }, 200);
  if (result === "unconfigured") {
    return json(
      { ok: false, error: "Email sending is not configured yet. Write to info@qnvotech.com instead." },
      503,
    );
  }
  await reportServerError("audit delivery failed");
  return json({ ok: false, error: "The request could not be sent. Email info@qnvotech.com instead." }, 502);
}

export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "POST" });
}
