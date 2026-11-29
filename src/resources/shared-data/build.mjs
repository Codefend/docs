import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  buildParserOptions,
  buildRuntimeOptions,
  buildTransformationOptions,
  obfuscate,
} from "codefend";

const root = process.cwd();
const mappings = JSON.parse(
  readFileSync(join(root, "shared-mapping.json"), "utf8"),
);
const parser = buildParserOptions({ name: "startWithMAndUnderscore" });
if (parser.error) throw new Error(JSON.stringify(parser.error));
const transformation = buildTransformationOptions({ static: mappings });
const output = resolve(root, "release");
mkdirSync(output, { recursive: true });

for (const side of ["server", "client"]) {
  // Each side has its own runtime, as in separate backend and frontend builds.
  const runtime = buildRuntimeOptions();
  const source = readFileSync(join(root, `source/${side}.mjs`), "utf8");
  const generated = obfuscate(source, transformation, parser.data, runtime);
  writeFileSync(join(output, `${side}.mjs`), generated);
}
console.log("Built server and client with independent runtimes.");
