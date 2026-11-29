---
title: Obfuscate shared JSON and XML fields
description: Use shared static mappings to obfuscate JSON keys and XML element and attribute names consistently across separately built backend and frontend code.
---

# Obfuscate shared JSON and XML fields

Codefend can make the field names exchanged between your backend and frontend less descriptive while keeping both sides compatible. Give both builds the same [static mappings](/advanced-usage/transformation/static-transformation): the server produces the renamed fields, and the client reads those same fields.

For example, both builds can replace `m_customerName` with `x1`. A JSON response then contains `"x1": "Ada"`, and the generated frontend reads `data.x1`. XML element names, attribute names, and the strings used to look them up can follow the same mapping. This addresses names in the data contract, beyond shortening local variables in JavaScript.

Use this for an application protocol whose producers and consumers you control. The JSON or XML stays valid and its runtime values stay unchanged. Codefend transforms source before execution; it does not intercept or transform network traffic.

## 1. Share one mapping between the builds

Use Node.js **22.18 or later** for this runnable example. In a new project directory:

```sh
npm init -y
npm install --save-dev codefend@3.3.0 @xmldom/xmldom@0.9.12
```

Codefend runs during the build. The XML parser package lets this Node.js demo execute the frontend XML reader; a browser already provides [`DOMParser`](https://developer.mozilla.org/en-US/docs/Web/API/DOMParser/parseFromString).

Create `shared-mapping.json`:

<<< @/resources/shared-data/shared-mapping.json

Keep this file as the single source for the protocol mapping, and give the exact same version to both builds. Static targets are used verbatim. Choose unique names valid as JavaScript properties and XML names, and reserve them against other fields or identifiers in the transformed source. The example keeps `schemaVersion` stable for compatibility checks.

## 2. Create the backend producer

Create `source/server.mjs`:

<<< @/resources/shared-data/source/server.mjs{js}

The JSON keys and XML names use the selected convention. The application's input fields, such as `order.customerName`, are separate from that wire format. XML values are escaped before serialization.

### Expected obfuscated source

After building with the shared mapping, the generated server source is:

<<< @/resources/shared-data/obfuscated/server.mjs{js}

The server creates the renamed JSON/XML fields directly at runtime. There is no separate decoding table sent with each response.

## 3. Create the frontend consumer

Create `source/client.mjs`:

<<< @/resources/shared-data/source/client.mjs{js}

Codefend applies the same mappings to property access, XML tag lookup strings, and the XML attribute lookup. The generated reader therefore expects `x1`, `x2`, and `x3`. It returns the application's regular object shape so the rest of this example does not depend on the wire field names.

In a browser, pass response text to `readJson(payload)` or `readXml(payload)`. The XML reader defaults to the browser's `DOMParser`; the Node.js demo supplies its parser explicitly. Keep your normal HTTP requests, content types, authentication, and validation.

## 4. Build each side independently

Create `build.mjs`:

<<< @/resources/shared-data/build.mjs{js}

Run it from the project root:

```sh
node build.mjs
```

The script reads each source file and writes `release/server.mjs` and `release/client.mjs`, leaving the originals unchanged. Each side starts with its own Codefend runtime. Agreement comes from the explicit shared mappings, rather than processing order or automatically allocated `Ox...` names. Other internal names can use automatic renaming, but every shared wire field must have an agreed static mapping.

The same contract can span different backend and frontend languages when their source references are prepared and transformed consistently. Use the [CLI language examples](/examples/list#languages) for non-JavaScript source, and run both endpoints with their actual toolchains. This example executes two JavaScript components; it does not establish compatibility for every serializer or framework.

## 5. Run the complete exchange

Create `demo.mjs`:

<<< @/resources/shared-data/demo.mjs{js}

Run from the project root:

```sh
node demo.mjs
```

Expected output:

<<< @/resources/shared-data/expected-output.txt{text}

The demo starts a temporary local HTTP server, fetches both responses, and closes the server after reading them. Both formats preserve `Ada`, `1800`, and `USD` while their selected field names change. The XML example includes renamed elements and an attribute. Both generated consumers reconstruct the expected order. The documentation checks execute this HTTP exchange and the original/generated producers and readers, including XML escaping and mismatched-contract failures.

## Add this to your workflow

For CLI or API builds, load the shared mapping into `transformation.static` before generating either component. For a bundler integration, pass the same array in the plugin options alongside the recommended parser:

```js
codefend({
  parser: { name: "startWithMAndUnderscore" },
  transformation: { static: sharedMappings },
});
```

Here, `sharedMappings` is the parsed contents of `shared-mapping.json`. Follow the [Vite](/examples/vite), [esbuild](/examples/esbuild), [Rollup](/examples/rollup), or [Webpack](/examples/webpack) guide for the correct plugin import and build configuration.

Keep field mappings versioned with the protocol. Rebuild both sides from that version and test actual serialized requests and responses before deployment. A cached frontend or older application may still use the previous field names; retain compatibility or use a versioned endpoint during the transition. The example's stable version field is a check, not an automatic migration mechanism.

Other text-based formats can use the same approach when all field references are controlled and the replacement names preserve the format's grammar. Transform field declarations, serializer annotations or templates, schemas, and consumer lookups together. A runtime serializer that derives names from untransformed metadata will need explicit integration. Database records, public APIs, third-party clients, and stored payloads should retain their existing contract unless deliberately migrated. Codefend does not rewrite arbitrary binary formats or already transmitted data.

## What remains visible

This is field-name obfuscation. Values, message structure, and client behavior remain available for inspection; static mappings are not secrets or access controls. Use HTTPS and your application's usual authentication and authorization. Because replacement is textual, matching literals in transformed source can change too; values arriving at runtime are not automatically renamed. Review [current limitations](/distribution/troubleshooting) and test the final payloads.
