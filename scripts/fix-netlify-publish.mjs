import { execSync } from "node:child_process";
import { existsSync, rmSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SITE_ID = "a72b46f6-6a73-4bc6-bdcd-d3518b07d9c6";
const root = process.cwd();
const stateFile = join(root, ".netlify", "state.json");

function netlifyApi(method, payload) {
  const json = JSON.stringify(payload);
  const out = execSync(`netlify api ${method} --data ${JSON.stringify(json)}`, {
    encoding: "utf8",
    stdio: ["pipe", "pipe", "inherit"],
  });
  return JSON.parse(out);
}

netlifyApi("updateSite", {
  site_id: SITE_ID,
  body: {
    build_settings: {
      cmd: "npm run build",
      dir: "",
      base: "",
    },
  },
});
console.log("OK: Cleared cloud publish directory.");

let siteId = SITE_ID;
if (existsSync(stateFile)) {
  try {
    siteId = JSON.parse(readFileSync(stateFile, "utf8")).siteId ?? SITE_ID;
  } catch {
    // ignore
  }
}

// Remove only cached toml (keeps build output), restore site link
const netlifyDir = join(root, ".netlify");
const cachedToml = join(netlifyDir, "netlify.toml");
if (existsSync(cachedToml)) {
  rmSync(cachedToml, { force: true });
  console.log("OK: Removed cached .netlify/netlify.toml (had publish=.next).");
}

if (!existsSync(stateFile)) {
  mkdirSync(netlifyDir, { recursive: true });
  writeFileSync(stateFile, JSON.stringify({ siteId }, null, "\t") + "\n");
}

console.log("\nDone. Run: netlify deploy --prod");
