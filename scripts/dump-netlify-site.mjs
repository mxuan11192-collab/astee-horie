import { execSync } from "node:child_process";

const out = execSync(
  `netlify api getSite --data ${JSON.stringify(JSON.stringify({ site_id: "a72b46f6-6a73-4bc6-bdcd-d3518b07d9c6" }))}`,
  { encoding: "utf8" },
);
const site = JSON.parse(out);
console.log(JSON.stringify({
  name: site.name,
  build_settings: site.build_settings,
  published_deploy: site.published_deploy?.id,
}, null, 2));
