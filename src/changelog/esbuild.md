---
title: esbuild plugin changelog
description: Release notes for esbuild-plugin-codefend.
---

# esbuild plugin changelog

## 3.4.0 (Unreleased) {#v3-4-0}

- Require Codefend `^3.4.0`.
- Keep release notes in the documentation site.

## 3.3.0 {#v3-3-0}

- Add `parser.name` with `codeOnly` and `startWithMAndUnderscore` choices.
- Recommend `startWithMAndUnderscore` for names marked with `m_`. Keep `codeOnly` as the default.
- Require Codefend `^3.3.0`, including its matching and replacement fixes.
- Validate parser settings.

## 3.2.2 {#v3-2-2}

- Introduce the esbuild plugin, using Codefend 3.2.1.
- Transform JavaScript, JSX, TypeScript, and TSX file modules before bundling.
- Respect loader overrides and leave other asset types unchanged.
- Share mappings across modules and reset state for rebuilds.
- Provide CommonJS and ESM entry points with TypeScript declarations.
