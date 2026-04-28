import { spawnSync } from "node:child_process";
import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const demoDir = path.join(rootDir, "examples", "qingxi-replica");
const distDir = path.join(demoDir, "dist");
const outputDir = path.join(rootDir, "deploy", "qingxi-demo");

const run = (command, args, cwd) => {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  if (result.error) {
    throw result.error;
  }

  if (result.status !== 0) {
    throw new Error(`${command} ${args.join(" ")} failed`);
  }
};

const copyFromDemo = async (from, to = from) => {
  await cp(path.join(demoDir, from), path.join(outputDir, to), {
    recursive: true,
  });
};

console.log("Building qingxi workbench...");
run("npm", ["run", "build"], demoDir);

console.log(`Preparing ${path.relative(rootDir, outputDir)}...`);
await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(distDir, outputDir, { recursive: true });

await copyFromDemo("compare.html");
await copyFromDemo("css");
await copyFromDemo("exports");
await copyFromDemo("stages");
await copyFromDemo("public");
await copyFromDemo("FINAL.md");
await copyFromDemo("PROCESS.md");
await copyFromDemo("README.md");

console.log("Demo site is ready:");
console.log(`  ${path.relative(rootDir, outputDir)}`);
console.log("");
console.log("Deploy that directory as the web root. Useful paths:");
console.log("  /");
console.log("  /compare.html");
console.log("  /exports/final.html");
