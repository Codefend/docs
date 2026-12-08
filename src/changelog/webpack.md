---
title: Webpack plugin changelog
description: Release notes for webpack-plugin-codefend.
---

# Webpack plugin changelog

Changes to `webpack-plugin-codefend`, newest first.

## 3.3.0 {#v3-3-0}

- Add `parser.name` with `codeOnly` and `startWithMAndUnderscore` choices.
- Recommend `startWithMAndUnderscore` for names marked with `m_`. Keep `codeOnly` as the default.
- Require Codefend `^3.3.0`, including its matching and replacement fixes.
- Validate parser settings.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/v3.3.0)

## 3.2.2 {#v3-2-2}

- Require Codefend 3.2.1 or later.
- Fix loading the ESM entry point.
- Use Webpack's supported asset update API.
- Keep Node.js 18 or later support and the existing CommonJS/ESM entry points.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/3.2.2)

## 3.2.1 {#v3-2-1}

- Display mapping statistics in a more readable table.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/3.2.1)

## 3.1.1 {#v3-1-1}

- Preserve `unused_webpack` and `webpack_module` by default.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/3.1.1)

## 3.1.0 {#v3-1-0}

- Use the Codefend 3 engine and add the `transformation.pool` option.
- Replace Webpack's deprecated `optimizeChunkAssets` hook with `processAssets`.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/3.1.0)

## 3.0.2 {#v3-0-2}

- Fix generated source not replacing the original source.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/3.0.2)

## 3.0.1 {#v3-0-1}

- Fix an error when importing the package.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/3.0.1)

## 3.0.0 {#v3-0-0}

- **Breaking:** adopt the Codefend 3 option structure. Existing configurations must be updated.
- Keep the Codefend 2 engine during this transition; the engine upgrade follows in 3.1.0.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/3.0.0)

## 2.0.2 {#v2-0-2}

- Fix an error when importing the package.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/2.0.2)

## 2.0.1 {#v2-0-1}

- Print statistics at the end of the build.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/2.0.1)

## 2.0.0 {#v2-0-0}

- Add compatibility with Codefend 2.
- Validate plugin options.

[Release record](https://github.com/Codefend/webpack-plugin-codefend/releases/tag/2.0.0)

## Earlier and maintenance releases

The [release archive](https://github.com/Codefend/webpack-plugin-codefend/releases) retains older entries and maintenance-only updates, including 3.0.3. This page omits development-tool dependency lists and releases without detailed functional notes.
