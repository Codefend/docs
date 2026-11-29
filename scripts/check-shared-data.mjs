import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { DOMParser } from "@xmldom/xmldom";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const resources = join(root, "src/resources/shared-data");
const scratch = realpathSync.native(tmpdir());
mkdirSync(scratch, { recursive: true });
const temporary = mkdtempSync(join(scratch, "shared-data-check-"));
const read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");

function run(script) {
  const result = spawnSync(process.execPath, [join(resources, script)], {
    cwd: temporary,
    encoding: "utf8",
    timeout: 15000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout.trim().replaceAll("\r\n", "\n");
}

try {
  cpSync(join(resources, "source"), join(temporary, "source"), {
    recursive: true,
  });
  cpSync(
    join(resources, "shared-mapping.json"),
    join(temporary, "shared-mapping.json"),
  );
  run("build.mjs");
  const modules = { original: {}, generated: {} };
  for (const side of ["server", "client"]) {
    const original = read(join(resources, `source/${side}.mjs`));
    const generated = read(join(temporary, `release/${side}.mjs`));
    assert.equal(read(join(temporary, `source/${side}.mjs`)), original);
    assert.notEqual(generated, original);
    assert.doesNotMatch(generated, /\bm_[A-Za-z][A-Za-z0-9]*\b/);
    assert.equal(
      generated,
      read(join(resources, `obfuscated/${side}.mjs`)),
      `Stale shared-data preview: ${side}; run npm run examples:update`,
    );
    modules.original[side] = await import(
      pathToFileURL(join(temporary, `source/${side}.mjs`))
    );
    modules.generated[side] = await import(
      pathToFileURL(join(temporary, `release/${side}.mjs`))
    );
  }
  assert.equal(
    read(join(temporary, "shared-mapping.json")),
    read(join(resources, "shared-mapping.json")),
  );

  const normal = { customerName: "Ada", totalCents: 1800, currency: "USD" };
  const escaped = {
    customerName: 'A&B <C> "D\'s"',
    totalCents: 0,
    currency: 'U"S&D',
  };
  const runtimeValue = { ...normal, customerName: "m_customerName" };
  for (const order of [normal, escaped, runtimeValue]) {
    for (const variant of ["original", "generated"]) {
      const server = modules[variant].server;
      const client = modules[variant].client;
      assert.deepEqual(client.readJson(server.createJson(order)), order);
      assert.deepEqual(client.readXml(server.createXml(order), DOMParser), order);
    }
  }
  const server = modules.generated.server;
  const client = modules.generated.client;
  const json = server.createJson(normal);
  const xml = server.createXml(normal);
  assert.deepEqual(JSON.parse(json), {
    schemaVersion: 1,
    x1: "Ada",
    x2: 1800,
    x3: "USD",
  });
  const document = new DOMParser().parseFromString(xml, "application/xml");
  assert.equal(document.getElementsByTagName("x1").item(0).textContent, "Ada");
  assert.equal(document.getElementsByTagName("x2").item(0).textContent, "1800");
  assert.equal(document.documentElement.getAttribute("x3"), "USD");
  assert.equal(document.documentElement.hasAttribute("m_currency"), false);
  assert.doesNotMatch(xml, /m_customerName|m_totalCents|m_currency/);

  // Old and new endpoints cannot silently mix two different field contracts.
  for (const [producer, consumer] of [
    [modules.original.server, client],
    [server, modules.original.client],
  ]) {
    assert.throws(
      () => consumer.readJson(producer.createJson(normal)),
      /Unexpected order fields/,
    );
    assert.throws(
      () => consumer.readXml(producer.createXml(normal), DOMParser),
      /Unexpected order fields/,
    );
  }
  assert.throws(
    () => client.readJson(json.replace('"schemaVersion":1', '"schemaVersion":2')),
    /Unsupported schema version/,
  );
  assert.throws(
    () =>
      client.readXml(
        xml.replace('schemaVersion="1"', 'schemaVersion="2"'),
        DOMParser,
      ),
    /Unsupported XML order/,
  );
  const expected = [
    `JSON: ${json}`,
    `XML: ${xml}`,
    "JSON summary: Ada: 1800 USD",
    "XML summary: Ada: 1800 USD",
  ].join("\n");
  assert.equal(run("demo.mjs"), expected);
  assert.equal(expected + "\n", read(join(resources, "expected-output.txt")));
  console.log(
    "Shared-data JSON/XML round trips, independent mappings, XML escaping, unchanged values, and mismatched-contract checks passed.",
  );
} finally {
  assert.ok(temporary.startsWith(scratch + sep), "Cleanup escapes docs scratch");
  rmSync(temporary, { recursive: true });
}
