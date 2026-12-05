import { absoluteUrl, companyName, publicEmail, siteUrl, tagline } from "@/lib/site";

const NAVY = "#02285F";
const BLUE = "#0070E8";
const TEAL = "#01A8D2";
const MINT = "#05D597";
const SLATE = "#425466";
const OFFWHITE = "#F4F8FC";
const WHITE = "#FFFFFF";

export type EmailField = { label: string; value: string };
export type BrandedEmailInput = {
  preview: string;
  eyebrow: string;
  title: string;
  intro: string;
  fields: EmailField[];
  messageLabel?: string;
  message?: string;
  note?: string;
  ctaLabel?: string;
  ctaHref?: string;
  footerNote?: string;
  tone?: "user" | "admin";
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function nl2br(value: string): string {
  return escapeHtml(value).replace(/\r\n/g, "\n").replace(/\n/g, "<br />");
}

function fieldRows(fields: EmailField[]): string {
  return fields
    .map(
      (field, index) => `
      <tr>
        <td style="padding:14px 18px;border-bottom:1px solid rgba(2,40,95,0.08);${index % 2 === 0 ? `background:${OFFWHITE};` : `background:${WHITE};`}">
          <div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;font-weight:700;color:${BLUE};margin:0 0 6px;">
            ${escapeHtml(field.label)}
          </div>
          <div style="font-size:15px;line-height:1.5;color:${NAVY};font-weight:600;">
            ${escapeHtml(field.value)}
          </div>
        </td>
      </tr>`,
    )
    .join("");
}

/** Branded HTML email — table layout + subtle CSS motion where clients allow it. */
export function renderBrandedEmailHtml(input: BrandedEmailInput): string {
  const tone = input.tone ?? "user";
  const accent = tone === "admin" ? BLUE : MINT;
  const ctaHref = input.ctaHref ?? absoluteUrl("/contact/");
  const ctaLabel = input.ctaLabel ?? "Visit QNVO Technologies";
  const messageBlock = input.message
    ? `
      <tr>
        <td style="padding:18px 18px 8px;">
          <div style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;font-weight:700;color:${BLUE};margin:0 0 8px;">
            ${escapeHtml(input.messageLabel ?? "Message")}
          </div>
          <div style="font-size:15px;line-height:1.65;color:${SLATE};background:${OFFWHITE};border:1px solid rgba(0,112,232,0.14);border-radius:14px;padding:16px 18px;">
            ${nl2br(input.message)}
          </div>
        </td>
      </tr>`
    : "";

  const noteBlock = input.note
    ? `
      <tr>
        <td style="padding:8px 18px 18px;">
          <div style="font-size:13px;line-height:1.55;color:${SLATE};border-left:3px solid ${accent};padding:4px 0 4px 12px;">
            ${escapeHtml(input.note)}
          </div>
        </td>
      </tr>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <meta name="supported-color-schemes" content="light" />
  <title>${escapeHtml(input.title)}</title>
  <style>
    @keyframes qnvoShine {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes qnvoFadeUp {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes qnvoPulse {
      0%, 100% { opacity: 0.55; }
      50% { opacity: 1; }
    }
    .qnvo-shell { animation: qnvoFadeUp 0.55s ease-out both; }
    .qnvo-bar {
      background: linear-gradient(90deg, ${BLUE}, ${TEAL}, ${MINT}, ${BLUE});
      background-size: 220% 100%;
      animation: qnvoShine 4.5s ease-in-out infinite;
    }
    .qnvo-dot { animation: qnvoPulse 2.2s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .qnvo-shell, .qnvo-bar, .qnvo-dot { animation: none !important; }
    }
  </style>
  <!--[if mso]>
  <style>body, table, td { font-family: Arial, sans-serif !important; }</style>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background:${OFFWHITE};color:${SLATE};font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
    ${escapeHtml(input.preview)}
  </div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${OFFWHITE};padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" class="qnvo-shell" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;background:${WHITE};border-radius:22px;overflow:hidden;border:1px solid rgba(2,40,95,0.08);box-shadow:0 18px 40px rgba(2,40,95,0.10);">
          <tr>
            <td class="qnvo-bar" style="height:6px;font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="background:linear-gradient(145deg, ${NAVY} 0%, #053a86 48%, ${BLUE} 100%);padding:28px 28px 24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <div style="font-size:12px;letter-spacing:0.14em;text-transform:uppercase;font-weight:700;color:rgba(255,255,255,0.78);margin:0 0 10px;">
                      ${escapeHtml(companyName)}
                    </div>
                    <div style="font-size:26px;line-height:1.2;font-weight:800;color:${WHITE};margin:0 0 8px;">
                      ${escapeHtml(input.title)}
                    </div>
                    <div style="font-size:13px;line-height:1.5;color:rgba(255,255,255,0.82);">
                      ${escapeHtml(tagline)}
                    </div>
                  </td>
                  <td align="right" valign="top" width="48">
                    <div class="qnvo-dot" style="width:14px;height:14px;border-radius:999px;background:${accent};box-shadow:0 0 0 6px rgba(5,213,151,0.18);"></div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px 8px;">
              <div style="display:inline-block;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;font-weight:800;color:${BLUE};background:rgba(0,112,232,0.08);border:1px solid rgba(0,112,232,0.16);border-radius:999px;padding:7px 12px;margin:0 0 14px;">
                ${escapeHtml(input.eyebrow)}
              </div>
              <p style="margin:0;font-size:16px;line-height:1.65;color:${SLATE};">
                ${escapeHtml(input.intro)}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:12px 18px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid rgba(2,40,95,0.08);border-radius:16px;overflow:hidden;">
                ${fieldRows(input.fields)}
                ${messageBlock}
                ${noteBlock}
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:26px 28px 10px;">
              <a href="${escapeHtml(ctaHref)}" style="display:inline-block;background:linear-gradient(135deg, ${BLUE}, ${TEAL});color:${WHITE};text-decoration:none;font-weight:700;font-size:14px;letter-spacing:0.02em;padding:14px 22px;border-radius:999px;box-shadow:0 10px 24px rgba(0,112,232,0.28);">
                ${escapeHtml(ctaLabel)}
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 28px;">
              <p style="margin:0 0 10px;font-size:13px;line-height:1.55;color:${SLATE};">
                ${escapeHtml(input.footerNote ?? `Questions? Write to ${publicEmail}.`)}
              </p>
              <p style="margin:0;font-size:12px;line-height:1.5;color:rgba(66,84,102,0.85);">
                ${escapeHtml(companyName)} · <a href="${escapeHtml(siteUrl)}" style="color:${BLUE};text-decoration:none;">${escapeHtml(siteUrl.replace(/^https?:\/\//, ""))}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function renderBrandedEmailText(input: BrandedEmailInput): string {
  const lines = [
    input.title,
    "",
    input.intro,
    "",
    ...input.fields.map((field) => `${field.label}: ${field.value}`),
  ];
  if (input.message) {
    lines.push("", `${input.messageLabel ?? "Message"}:`, input.message);
  }
  if (input.note) {
    lines.push("", input.note);
  }
  lines.push(
    "",
    input.footerNote ?? `Questions? Write to ${publicEmail}.`,
    "",
    `— ${companyName}`,
    siteUrl,
  );
  return lines.join("\n");
}
