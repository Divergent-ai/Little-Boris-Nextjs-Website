import { cp, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const standalone = join(root, ".next", "standalone");

if (!existsSync(standalone)) {
  console.error("Standalone output was not found. Run the production build first.");
  process.exit(1);
}

await mkdir(join(standalone, ".next"), { recursive: true });

if (existsSync(join(root, "public"))) {
  await cp(join(root, "public"), join(standalone, "public"), {
    recursive: true,
    force: true,
  });
}

if (existsSync(join(root, ".next", "static"))) {
  await cp(join(root, ".next", "static"), join(standalone, ".next", "static"), {
    recursive: true,
    force: true,
  });
}

console.log("Standalone assets prepared.");
