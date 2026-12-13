/**
 * Runs the matching tests with plain `node --test`.
 *
 * The project has no test framework, and `lib/*.js` is ESM inside a CommonJS
 * package (Next compiles it, Node would not). So each module under test is
 * copied to a temp folder as `.mjs` with its `@/lib/...` imports rewritten to
 * relative paths, and the tests run against those copies.
 *
 *   npm test
 */
import { cp, mkdtemp, readFile, readdir, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const MODULES = ["matchText", "assignRows", "assignPlan"];

const work = await mkdtemp(path.join(tmpdir(), "bookmark-tests-"));

for (const name of MODULES) {
  const source = await readFile(path.join(root, "lib", `${name}.js`), "utf8");
  const rewritten = source.replace(/from "@\/lib\/([\w-]+)"/g, 'from "./$1.mjs"');
  await writeFile(path.join(work, `${name}.mjs`), rewritten);
}

const testFiles = [];
for (const file of await readdir(here)) {
  if (!file.endsWith(".test.mjs")) continue;
  await cp(path.join(here, file), path.join(work, file));
  testFiles.push(path.join(work, file));
}
if (!testFiles.length) {
  console.error("No *.test.mjs files found in", here);
  process.exit(1);
}

// Files are listed explicitly: passing a directory to `node --test` is not
// supported on every Node version this project is built with.
const child = spawn(process.execPath, ["--test", ...testFiles], { stdio: "inherit" });
child.on("exit", (code) => process.exit(code ?? 1));
