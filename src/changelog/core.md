---
title: Codefend changelog
description: Release notes for Codefend core and the command-line tool.
---

# Codefend

## 3.4.0 {#v3-4-0}

<p class="release-meta"><time datetime="2026-12-09">2026-12-09</time> · <a href="https://github.com/Codefend/core/releases/tag/v3.4.0">GitHub release</a></p>

- Generate new CLI configurations with the `startWithMAndUnderscore` parser for `m_` names. Existing configurations and the omitted-parser fallback stay unchanged.
- Check generation paths before removing output, rejecting missing input and unsafe destinations.
- Keep the configured output path unchanged while renaming matching file and folder names inside it.
- Exclude the generated output directory from source traversal.
- Copy files with common binary extensions unchanged and obfuscate UTF-8 text. Copy unsupported encodings and control bytes unchanged, with a warning for each file instead of stopping generation. See [file handling](/distribution/build-and-deployment#cli-generate-source-before-your-build).
- Warn that `default`, `codeOnly`, `fileOnly`, and `Parser_A` will be removed in v4, with [migration guidance](/basic-usage/naming-conventions/ai-assisted-migration).

## 3.3.0 {#v3-3-0}

<p class="release-meta"><time datetime="2026-11-28">2026-11-28</time> · <a href="https://github.com/Codefend/core/releases/tag/v3.3.0">GitHub release</a></p>

- Add the opt-in `startWithMAndUnderscore` parser for explicitly marked `m_` names. Existing parser defaults stay unchanged.
- Preserve the selected parser's exact matches and casing during replacement.
- Treat static replacement keys as literal, case-sensitive text.
- Prefer longer matches that start at the same position, and apply replacements once so inserted text is not replaced again.

## 3.2.1 {#v3-2-1}

<p class="release-meta"><time datetime="2026-11-25">2026-11-25</time> · <a href="https://github.com/Codefend/core/releases/tag/3.2.1">GitHub release</a></p>

- Correct the `--check` and `--obfuscate` help descriptions.
- Count repeated matches correctly in statistics.
- Preserve `process.argv` when calling `startCLI`.
- Stop generation when a required file cannot be read.

## 3.2.0 {#v3-2-0}

<p class="release-meta"><time datetime="2024-08-18">2024-08-18</time> · <a href="https://github.com/Codefend/core/releases/tag/3.2.0">GitHub release</a></p>

- Display statistics, errors, and warnings in tables.
- Fix validation errors for valid pool entries.

## 3.1.0 {#v3-1-0}

<p class="release-meta"><time datetime="2024-08-04">2024-08-04</time> · <a href="https://github.com/Codefend/core/releases/tag/3.1.0">GitHub release</a></p>

- Add the `codeOnly` and `fileOnly` parser presets.
- Rename `Parser_A` to `default`, keeping the old name as a deprecated alias.
- Add `debug.ignoredWarnings` to hide all warnings or selected warning codes.
- Exclude `package-lock.json` from generation in new configurations.

## 3.0.2 {#v3-0-2}

<p class="release-meta"><time datetime="2024-07-17">2024-07-17</time> · <a href="https://github.com/Codefend/core/releases/tag/3.0.2">GitHub release</a></p>

- Improve CLI output and correct the displayed count of obfuscated words.

## 3.0.0 {#v3-0-0}

<p class="release-meta"><time datetime="2023-12-27">2023-12-27</time> · <a href="https://github.com/Codefend/core/releases/tag/v3.0.0">GitHub release</a></p>

- Add CLI file and folder renaming, including matching path references in source text.
- Add pool transformation to choose replacement words from a supplied list or text.
- **Breaking:** change the `.codefendrc.json` format. See the [v3 migration guide](/migrations/codefend-v3).

## 2.1.0 {#v2-1-0}

<p class="release-meta"><time datetime="2023-02-12">2023-02-12</time> · <a href="https://github.com/Codefend/core/releases/tag/v2.1.0">GitHub release</a></p>

- Check for outdated configuration files.
- Replace the old `debug` option with `stats`.

## 2.0.0 {#v2-0-0}

<p class="release-meta"><time datetime="2023-02-12">2023-02-12</time> · <a href="https://github.com/Codefend/core/releases/tag/v2.0.0">GitHub release</a></p>

- Fix CLI startup failures.
- Rework statistics and show more detail about processed, ignored, and predefined words.
- **Breaking:** update statistics behavior.

## 1.6.0 {#v1-6-0}

<p class="release-meta"><time datetime="2023-01-12">2023-01-12</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.6.0">GitHub release</a></p>

- Show ignored and predefined words separately from other matches.
- Respect the setting that disables debug output.

## 1.5.3 {#v1-5-3}

<p class="release-meta"><time datetime="2023-01-09">2023-01-09</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.5.3">GitHub release</a></p>

- Exclude source files from the npm package and update package keywords.

## 1.5.2 {#v1-5-2}

<p class="release-meta"><time datetime="2023-01-09">2023-01-09</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.5.2">GitHub release</a></p>

- Correct the package version to 1.5.2.

## 1.5.1 {#v1-5-1}

<p class="release-meta"><time datetime="2023-01-09">2023-01-09</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.5.1">GitHub release</a></p>

- Remove the filename-matching rule from default options and clarify CLI help.

## 1.5.0 {#v1-5-0}

<p class="release-meta"><time datetime="2023-01-07">2023-01-07</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.5.0">GitHub release</a></p>

- Add the `-v` shortcut to display the CLI version.

## 1.4.1 {#v1-4-1}

<p class="release-meta"><time datetime="2023-01-06">2023-01-06</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.4.1">GitHub release</a></p>

- Add the output directory to generation's internal ignore list.

## 1.4.0 {#v1-4-0}

<p class="release-meta"><time datetime="2023-01-06">2023-01-06</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.4.0">GitHub release</a></p>

- Fix the CLI launcher and missing debug settings in generated configurations.
- Enable debug output by default and improve logging.
- Keep `node_modules` unchanged during transformation by default.

## 1.3.0 {#v1-3-0}

<p class="release-meta"><time datetime="2023-01-05">2023-01-05</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.3.0">GitHub release</a></p>

- Add CLI initialization, configuration checks, version display, and generation across project folders.
- Load custom regular expressions from configuration files.
- Keep the configuration file out of obfuscation.

## 1.2.0 {#v1-2-0}

<p class="release-meta"><time datetime="2023-01-04">2023-01-04</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.2.0">GitHub release</a></p>

- Add logging.

## 1.1.0 {#v1-1-0}

<p class="release-meta"><time datetime="2023-01-03">2023-01-03</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.1.0">GitHub release</a></p>

- Improve package exports.

## 1.0.0 {#v1-0-0}

<p class="release-meta"><time datetime="2023-01-03">2023-01-03</time> · <a href="https://github.com/Codefend/core/releases/tag/v1.0.0">GitHub release</a></p>

- Initial release with support for multiple parser expressions.
