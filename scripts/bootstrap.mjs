import { execFileSync } from "node:child_process";
execFileSync("git", ["submodule", "update", "--init", "--recursive"], {
  stdio: "inherit",
});
for (const cwd of ["smartcontracts", "frontend"])
  execFileSync("npm", ["ci"], { cwd, stdio: "inherit" });
