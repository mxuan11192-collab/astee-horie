import { execSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SITE_ID = "a72b46f6-6a73-4bc6-bdcd-d3518b07d9c6";

const out = execSync(
  `netlify api getSite --data ${JSON.stringify(JSON.stringify({ site_id: SITE_ID }))}`,
  { encoding: "utf8" },
);

const site = JSON.parse(out);
const dir = site.build_settings?.dir ?? "";

console.log("Site:", site.name);
console.log("Publish directory (cloud):", dir === "" ? "(empty - OK)" : dir);

const localToml = join(process.cwd(), ".netlify", "netlify.toml");
if (existsSync(localToml)) {
  const content = readFileSync(localToml, "utf8");
  if (/^publish = .*\.next/m.test(content)) {
    console.error("\nLOI: Cache van co publish=.next — chay lai fix script");
    process.exit(1);
  }
  if (/^publish = /m.test(content)) {
    console.warn("\nCanh bao: local cache co publish — co the gay loi");
  }
}

if (dir !== "") {
  console.error("\nLOI: Cloud publish directory van la:", dir);
  process.exit(1);
}

console.log("\nCau hinh OK — chay: netlify deploy --prod");
