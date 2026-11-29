# How Codefend works

## 1. Find matching text

A [parser](/advanced-usage/parser/overview) is a list of regular expressions. The built-in rules find underscore names such as `m_temperature` and certain hyphenated paths such as `file-sensor`.

Matching is textual: Codefend does not resolve variable scope, distinguish a class member from a local variable, or restrict matches to executable code. The same text in a string or comment can be selected.

## 2. Assign replacement names

The [transformation settings](/advanced-usage/transformation/list) choose what each selected word becomes. The default uses `Ox` followed by an index. For a fresh runtime processing this snippet alone:

```js
const m_value = 7;
console.log(m_value);
```

the output is:

```js
const Ox0 = 7;
console.log(Ox0);
```

The exact numbering in a larger project depends on the words processed. Use the mapping statistics and generated output when reviewing a build; do not treat these small example numbers as a project-wide naming contract.

### Agree on data fields across systems

Use [static transformations](/advanced-usage/transformation/static-transformation) for names that must agree across independent builds. If every participant maps `m_customerName` to `x1`, a sending system can emit `{"x1":"Ada"}` and its generated consumer can read `data.x1`. This can coordinate apps, services, games and game servers, or Arduino and other devices, as well as backend/frontend code. XML element and attribute names can use the same pattern. See the [complete JSON/XML exchange](/examples/shared-data) for a shared mapping file, executable JavaScript producers and consumers, and deployment compatibility guidance.

## 3. Generate or bundle

The CLI copies the configured input to a generated directory, transforms matching paths, and processes the copied text files. Build and test that generated source with your usual tools.

The [Rollup](/examples/rollup), [Vite](/examples/vite), [esbuild](/examples/esbuild), and [Webpack](/examples/webpack) integrations run during bundling instead. They do not use the CLI's source-directory generation settings.

## Verify the result

Keep public APIs, library names, required entry points, and external data formats compatible. For example, an Arduino sketch must retain `setup()` and `loop()`. Inspect the [Arduino workflow](/examples/arduino) for a concrete example.

Obfuscation changes names; it does not encrypt data or guarantee protection against reverse engineering. Read the [current limitations](/distribution/troubleshooting) before using it on a larger project.
