---
title: Vite plugin changelog
description: Release notes for vite-plugin-codefend.
---

# Vite plugin changelog

Changes to `vite-plugin-codefend`, newest first.

## 3.3.0 {#v3-3-0}

- Add `parser.name` with `codeOnly` and `startWithMAndUnderscore` choices.
- Recommend `startWithMAndUnderscore` for names marked with `m_`. Keep `codeOnly` as the default.
- Require Codefend `^3.3.0`, including its matching and replacement fixes.
- Validate parser settings.

[Release record](https://github.com/Codefend/vite-plugin-codefend/releases/tag/v3.3.0)

## 3.2.2 {#v3-2-2}

- Introduce the dedicated Vite plugin, using Codefend 3.2.1.
- Obfuscate production builds after framework transforms.
- Preserve Vite helpers, asset/preload markers, and the Rolldown runtime.
- Provide CommonJS and ESM entry points with TypeScript declarations.

[Historical changelog](https://github.com/Codefend/vite-plugin-codefend/blob/main/CHANGELOG.md#322)
