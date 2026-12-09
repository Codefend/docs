---
title: Vite plugin changelog
description: Release notes for vite-plugin-codefend.
---

# Vite plugin changelog

## 3.4.0 (Unreleased) {#v3-4-0}

- Require Codefend `^3.4.0`.
- Keep release notes in the documentation site.

## 3.3.0 {#v3-3-0}

- Add `parser.name` with `codeOnly` and `startWithMAndUnderscore` choices.
- Recommend `startWithMAndUnderscore` for names marked with `m_`. Keep `codeOnly` as the default.
- Require Codefend `^3.3.0`, including its matching and replacement fixes.
- Validate parser settings.

## 3.2.2 {#v3-2-2}

- Introduce the dedicated Vite plugin, using Codefend 3.2.1.
- Obfuscate production builds after framework transforms.
- Preserve Vite helpers, asset/preload markers, and the Rolldown runtime.
- Provide CommonJS and ESM entry points with TypeScript declarations.
