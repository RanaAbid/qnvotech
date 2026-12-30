/**
 * Generate content/public-root/llms-full.txt from published site content.
 * Usage: node --import tsx scripts/gen-llms-full.mjs
 * (Prefer: npx tsx scripts/gen-llms-full.ts — this mjs loads via dynamic import of built data.)
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

async function load(rel) {
  return import(pathToFileURL(join(root, rel)).href);
}

const { services, faqs } = await load("lib/data.ts");
const { pricingLines } = await load("content/leads.ts");
const { deliveryPhases } = await load("content/how-we-deliver.ts");
const { publishedInsights } = await load("content/insights.ts");
const { products } = await load("content/products.ts");

const lines = [];
lines.push("# QNVO Technologies — llms-full.txt");
lines.push("");
lines.push(
  "> Expanded site summary for AI systems. Facts only from the public website. Not a quote, client list, or performance claim.",
);
lines.push("");
lines.push("Public email: info@qnvotech.com");
lines.push("Canonical site: https://qnvotech.com/");
lines.push("Compact index: https://qnvotech.com/llms.txt");
lines.push("");
lines.push("## How we deliver");
for (const p of deliveryPhases) {
  lines.push(`- ${p.title}: ${p.summary} ${p.detail}`);
}
lines.push("");
lines.push("## Pricing (published starter tiers, USD)");
for (const line of pricingLines) {
  const tiers = line.tiers.map((t) => `${t.name} ${t.priceLabel}`).join(" / ");
  const maint = line.maintenance
    ? ` + ${line.maintenance.label} ${line.maintenance.priceLabel}`
    : "";
  lines.push(`- [${line.title}](https://qnvotech.com${line.href}): ${tiers}${maint}. ${line.summary}`);
}
lines.push("");
lines.push("## Products");
lines.push("- [Products](https://qnvotech.com/products/): QNVO software product catalog.");
for (const product of products) {
  const live = product.appUrl ? ` Live app: ${product.appUrl}.` : "";
  lines.push(`- [${product.shortName}](https://qnvotech.com/products/${product.slug}/): ${product.tagline}${live}`);
}
lines.push(
  "- [My POS use cases](https://qnvotech.com/products/my-pos/use-cases/): Retail counter, warehouse stock, wholesale quotations and multi-user teams, mapped only to verified My POS modules.",
);
lines.push("");
lines.push(`## Services (${services.length})`);
for (const s of services) {
  lines.push(`- [${s.title}](https://qnvotech.com/services/${s.slug}/): ${s.card}`);
}
lines.push("");
lines.push("## FAQ (site FAQ page)");
for (const f of faqs) {
  lines.push(`### ${f.question}`);
  lines.push(f.answer);
  lines.push("");
}
lines.push("## Insights");
for (const a of publishedInsights()) {
  lines.push(
    `- [${a.title}](https://qnvotech.com/insights/${a.slug}/): ${a.description} Published ${a.publishedAt}.`,
  );
}
lines.push("");
lines.push("## Notes");
lines.push("- No phone number is published.");
lines.push("- Rankings, revenue, uptime SLAs and invented client lists are not promised on this site.");
lines.push("- Final fees and timelines belong in a written agreement.");
lines.push("");

const out = join(root, "content/public-root/llms-full.txt");
writeFileSync(out, lines.join("\n"), "utf8");
console.log(`Wrote ${out} (${lines.length} lines)`);
