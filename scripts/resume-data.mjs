// Writes docs/resume/data.json from the portfolio content, so the resume is
// built from the same words as the site. Run through `npm run resume`.
import { writeFileSync } from "node:fs";
import {
  achievement,
  education,
  experience,
  featuredProjects,
  moreProjects,
  profile,
  skillGroups,
} from "../src/data/portfolio.ts";

const data = {
  profile,
  skillGroups: skillGroups.map(({ title, skills }) => ({ title, skills })),
  experience: experience.map(({ role, company, period, points }) => ({ role, company, period, points })),
  projects: [...featuredProjects, ...moreProjects]
    .filter((p) => p.resume)
    .map(({ title, kind, link, points, tags }) => ({ title, kind, link, points, tags })),
  achievement,
  education,
};

const out = new URL("../docs/resume/data.json", import.meta.url);
writeFileSync(out, JSON.stringify(data, null, 2) + "\n");
console.log(`wrote ${out.pathname}`);
