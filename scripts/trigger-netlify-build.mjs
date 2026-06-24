import { execSync } from "node:child_process";

const SITE_ID = "a72b46f6-6a73-4bc6-bdcd-d3518b07d9c6";

execSync(
  `netlify api createSiteBuild --data ${JSON.stringify(JSON.stringify({ site_id: SITE_ID }))}`,
  { stdio: "inherit" },
);

console.log("\nDa khoi dong build moi tren Netlify. Xem tai:");
console.log("https://app.netlify.com/projects/asteehorie/deploys");
