import { execFileSync } from "node:child_process";
function run(cmd, args, cwd = ".") {
  execFileSync(cmd, args, { cwd, stdio: "inherit" });
}
run("npm", ["run", "sync:contracts"]);
run("npm", ["test"], "smartcontracts");
run("npm", ["run", "lint"], "frontend");
run("npm", ["run", "typecheck"], "frontend");
run("npm", ["test"], "frontend");
run("npm", ["run", "build"], "frontend");
run("npm", ["run", "test:e2e"], "frontend");
