---
title: esbuild plugin changelog
description: Release notes for esbuild-plugin-codefend.
---

# esbuild plugin changelog

Changes to `esbuild-plugin-codefend`, newest first.

## 3.3.0 {#v3-3-0}

- Add `parser.name` with `codeOnly` and `startWithMAndUnderscore` choices.
- Recommend `startWithMAndUnderscore` for names marked with `m_`. Keep `codeOnly` as the default.
- Require Codefend `^3.3.0`, including its matching and replacement fixes.
- Validate parser settings.

[Release record](https://github.com/Codefend/esbuild-plugin-codefend/releases/tag/v3.3.0)

## 3.2.2 {#v3-2-2}

- Introduce the esbuild plugin, using Codefend 3.2.1.
- Transform JavaScript, JSX, TypeScript, and TSX file modules before bundling.
- Respect loader overrides and leave other asset types unchanged.
- Share mappings across modules and reset state for rebuilds.
- Provide CommonJS and ESM entry points with TypeScript declarations.

[Historical changelog](https://github.com/Codefend/esbuild-plugin-codefend/blob/main/CHANGELOG.md#322)
