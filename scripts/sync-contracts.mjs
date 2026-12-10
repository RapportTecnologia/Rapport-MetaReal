import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync } from "node:fs";
execFileSync("npm", ["run", "export:abi"], {
  cwd: "smartcontracts",
  stdio: "inherit",
});
for (const [dir, files] of [
  ["abi", ["MetaRealLandNFT", "MetaRealProjectNFT", "MetaRealMarketplace"]],
  ["deployments", ["local", "sepolia"]],
]) {
  mkdirSync("frontend/src/blockchain/" + dir, { recursive: true });
  for (const name of files)
    copyFileSync(
      "smartcontracts/" + dir + "/" + name + ".json",
      "frontend/src/blockchain/" + dir + "/" + name + ".json",
    );
}
