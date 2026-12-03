import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { serviceCatalog } from "../content/services";
import { industries } from "../content/industries";
import { products } from "../content/products";
import { technologyGroups } from "../content/technologies";
import { teamMembers } from "../content/team";
import { useCases, useCaseCategories } from "../content/use-cases";
import { insights } from "../content/insights";
import {
  deliveryPhases,
  deliveryExpectations,
  deliveryServiceTracks,
} from "../content/how-we-deliver";
import {
  partnerIntro,
  partnerModels,
  partnerSteps,
  partnerNonClaims,
} from "../content/partners";
import { resourceGroups } from "../content/resources";
import { privacyPolicy, termsOfUse, accessibilityStatement } from "../content/legal";
import {
  serviceGroups,
  faqs,
  processSteps,
  caseStudies,
  caseStudyFaqs,
} from "../lib/data";

const outDir = "D:/wamp64/www/qnvotech/qnvo-revamp/includes/data";
mkdirSync(outDir, { recursive: true });

function write(name: string, data: unknown) {
  const path = join(outDir, `${name}.json`);
  writeFileSync(path, JSON.stringify(data, null, 2), "utf8");
  const count = Array.isArray(data) ? ` (${data.length})` : "";
  console.log(`wrote ${name}.json${count}`);
}

// serviceGroups has match functions — serialize without them
const groups = serviceGroups.map((g) => ({
  id: g.id,
  title: g.title,
  shortTitle: g.shortTitle,
  blurb: g.blurb,
  tone: g.tone,
  slugs: g.slugs ?? null,
  matchPrefix: g.id === "ai" ? "ai-" : null,
}));

write("services", serviceCatalog);
write("service_groups", groups);
write("industries", industries);
write("products", products);
write("technologies", technologyGroups);
write("team", teamMembers);
write("use_cases", useCases);
write("use_case_categories", [...useCaseCategories]);
write("insights", insights);
write("how_we_deliver", {
  phases: deliveryPhases,
  expectations: deliveryExpectations,
  tracks: deliveryServiceTracks,
});
write("partners", {
  intro: partnerIntro,
  models: partnerModels,
  steps: partnerSteps,
  nonClaims: partnerNonClaims,
});
write("resources", resourceGroups);
write("legal", {
  privacy: privacyPolicy,
  terms: termsOfUse,
  accessibility: accessibilityStatement,
});
write("faqs", faqs);
write("process_steps", processSteps);
write("case_studies", caseStudies);
write("case_study_faqs", caseStudyFaqs);

console.log("done");
