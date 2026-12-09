---
title: Rollup plugin changelog
description: Release notes for rollup-plugin-codefend.
---

# Rollup plugin changelog

## 3.4.0 (Unreleased) {#v3-4-0}

- Require Codefend `^3.4.0`.
- Keep release notes in the documentation site.

## 3.3.0 {#v3-3-0}

- Add `parser.name` with `codeOnly` and `startWithMAndUnderscore` choices.
- Recommend `startWithMAndUnderscore` for names marked with `m_`. Keep `codeOnly` as the default.
- Require Codefend `^3.3.0`, including its matching and replacement fixes.
- Validate parser settings.

## 3.2.2 {#v3-2-2}

- Require Codefend 3.2.1 or later.
- Fix Vite 8 builds by preserving generated runtime helpers.

## 3.2.1 {#v3-2-1}

- Display mapping statistics in a more readable table.

## 3.2.0 {#v3-2-0}

- Use the Codefend 3 engine and add the `transformation.pool` option.

## 3.1.2 {#v3-1-2}

- Correct the package repository URL and update development tools and formatting checks.

## 3.1.1 {#v3-1-1}

- Correct the Node.js example.

## 3.1.0 {#v3-1-0}

- Add Rollup 4 support.
- Reduce the plugin bundle size.

## 3.0.1 {#v3-0-1}

- Fix an error when importing the package.

## 3.0.0 {#v3-0-0}

- **Breaking:** adopt the Codefend 3 option structure. Existing configurations must be updated.
- Keep the Codefend 2 engine during this transition; the engine upgrade follows in 3.2.0.

## 2.0.3 {#v2-0-3}

- Fix an ESM reference error.

## 2.0.1 {#v2-0-1}

- Print statistics at the end of the build.

## 2.0.0 {#v2-0-0}

- Add compatibility with Codefend 2.
- Validate plugin options.

## 1.0.1 {#v1-0-1}

- Require Codefend `^1.6.0` and expand the ignored/predefined-name examples.

## 1.0.0 {#v1-0-0}

- Initial release of the Rollup plugin.
