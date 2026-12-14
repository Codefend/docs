# Codefend documentation

Guides and examples for [Codefend](https://www.npmjs.com/package/codefend), published at [codefend.github.io/docs](https://codefend.github.io/docs/).

The [example index](src/examples/list.md) covers JavaScript/TypeScript, Python, C#, Java, C/C++, Go, Rust, PHP, Ruby, Kotlin, Swift, Dart, R, Lua, SQL, Bash, PowerShell, and HTML/CSS. It also links the Arduino, Vite, esbuild, Rollup, and Webpack build guides.

Bundler integrations are available through [vite-plugin-codefend](https://www.npmjs.com/package/vite-plugin-codefend), [esbuild-plugin-codefend](https://www.npmjs.com/package/esbuild-plugin-codefend), [rollup-plugin-codefend](https://www.npmjs.com/package/rollup-plugin-codefend), and [webpack-plugin-codefend](https://www.npmjs.com/package/webpack-plugin-codefend). The [Vite guide](src/examples/vite.md) uses the dedicated Vite plugin, which runs automatically during production builds. The [esbuild guide](src/examples/esbuild.md) builds and executes a two-module JavaScript example.

For an existing project, use the [AI migration guide](src/basic-usage/naming-conventions/ai-assisted-migration.md) and its copyable prompt to adopt Codefend's code naming conventions.

The [shared JSON/XML guide](src/examples/shared-data.md) explains static mappings between two or more systems, including apps, services, games and game servers, Arduino boards, and other devices. Backend/frontend communication is one case; its runnable JavaScript producers/readers verify renamed JSON keys and XML fields through a local HTTP exchange, with mapping-version guidance for every participant.

## Development

Use Node.js 22.18 or later. CI uses Node.js 24. This requirement belongs to the documentation tools, including CSpell; Codefend's runtime requirement remains Node.js 18 or later.

```sh
npm ci
npm run docs:dev
```

The CLI examples use the installed Codefend 3.3.0 or later package and select `startWithMAndUnderscore`. The bundler guides require plugin versions 3.3.0 or later to expose the same parser choice.

## Validation

```sh
npm run check
```

This runs spelling, analytics consent/event checks, executable CLI examples, the production site build, and generated-page checks for links, canonical metadata, and the sitemap. The site build also rejects dead Markdown links.

- `npm run examples:check` executes the original and generated Node.js program, then verifies the Arduino transformation against the displayed sketch, preserving required filenames and APIs.
- The same command checks every language fixture through the actual Codefend CLI: source and filenames are preserved, selected names are replaced, direct API results agree, and inverse mappings restore the original text. It also executes the SQL example in SQLite and checks HTML/CSS references.
- It also builds the shared-data producer and consumer with independent Codefend runtimes, executes their JSON/XML HTTP exchange, and checks XML escaping, unchanged runtime values, preserved source, and rejection of mismatched contracts. The XML parser development dependency runs the browser-style XML reader in Node.js; these checks do not claim browser execution.
- These checks do not install every language toolchain or claim every example was compiled. Follow each language guide to compile/run both versions with your own SDK. Runtime checks performed during authoring are recorded separately from source-transformation checks.
- Arduino board compilation requires Arduino CLI and the board platform. Follow the Arduino guide to compile both versions; the automated source check does not compile firmware or test hardware.
- `npm run docs:preview` serves the production build for a local review.

VitePress is kept on stable 1.6.4. A scoped override updates its Vite dependency to the compatible 6.4.6 security line; the Vue plugin supports Vite 6. Review this override when upgrading VitePress. See the [upstream discussion](https://github.com/vuejs/vitepress/issues/5201).

## Writing guides

Add complete tutorials under `src/examples`, with a descriptive title and description in frontmatter. Link them from the sidebar and example index. Keep reusable code under `src/resources` and import it into Markdown so the displayed code matches the files checked by scripts.

Language fixtures live under `src/resources/languages/<language>/`: a `source` directory, `codefend.config.json`, and `example.json` with the route, source filenames, entry file, and expected output. The scripts discover these fixtures to check transformation behavior and require each guide in the generated sitemap. Keep build artifacts outside `source`.

CLI fixtures mark application-owned identifiers with `m_` and select the `startWithMAndUnderscore` preset. Use custom parsers only when demonstrating a different convention. The check/update scripts use temporary directories outside this repository. Set `CODEFEND_EXAMPLE_RESULTS` to an output path to retain the language checks as JSON.

Recommend global Codefend installation for CLI tutorials outside Node.js projects, and local dependencies for Node.js, TypeScript, and bundler projects. Prefer supported source-file runners when they avoid a separate project or build configuration. Show required configuration and meaningful overrides; leave default options implicit. The obfuscation command already checks configuration.

Place an expected obfuscated-source preview immediately after the original code, then explain how to add the transformation to an existing workflow. Regenerate CLI previews with `npm run examples:update`; the example checks compare them with actual CLI output. Bundler previews record actual build output and source/config fingerprints and must be refreshed from a real bundler build when those inputs change.

Resource Markdown fragments and the old authoring template are excluded from site routes, search, and the sitemap. They remain available to Markdown includes.

Use the deployed `/docs/` base when changing site metadata. The build generates canonical and sharing URLs plus a sitemap containing public pages. Search-engine indexing and ranking depend on the search engines; generating metadata does not guarantee placement.

## Writing release notes

New changelog entries for core and all plugins live only in this docs repository. Existing package-repository changelogs remain historical records.

1. Add a concise entry at the top of the package's page under `src/changelog`. Keep features, fixes, compatibility changes, and migration steps that affect users.
2. Use only the package's version and a stable explicit anchor, for example `## 3.4.0 {#v3-4-0}`. Do not add release-status labels.
3. Merge and deploy the docs before linking the entry from a GitHub release. GitHub release descriptions link here; do not maintain a second copy of the notes in a package repository.
4. Include every stable tag and GitHub release. Skip prereleases. Summarize commit diffs when release notes are missing; use "No notable changes." when nothing notable can be verified.

Copy the matching line into a GitHub release description:

| Package | Release description |
| --- | --- |
| Core | `See the [changelog](https://codefend.github.io/docs/changelog/core).` |
| Vite | `See the [changelog](https://codefend.github.io/docs/changelog/vite).` |
| Rollup | `See the [changelog](https://codefend.github.io/docs/changelog/rollup).` |
| Webpack | `See the [changelog](https://codefend.github.io/docs/changelog/webpack).` |
| esbuild | `See the [changelog](https://codefend.github.io/docs/changelog/esbuild).` |

For a specific version, append its anchor. For example:

```md
See the [Codefend 3.4.0 changelog](https://codefend.github.io/docs/changelog/core#v3-4-0).
```

## Deployment

Pull requests run the validation workflow. The Pages workflow validates and deploys on pushes to `main` or an explicit manual run. Deploy permissions are limited to the deployment job.

### Analytics

1. Create a Google Analytics 4 Web data stream with `https://` selected and `codefend.github.io` as the website domain.
2. Turn on **Enhanced measurement**. Enable **Page views** (including page changes based on browser history events) and **Outbound clicks**; leave the other measurement options off. Google records these events automatically.
3. In GitHub **Settings → Secrets and variables → Actions → Variables**, add `VITE_GA_MEASUREMENT_ID` with the stream's `G-…` Measurement ID. This identifier is public.
4. Deploy and verify page navigation and outbound clicks in Google Analytics Realtime after accepting analytics. Rejecting must produce no Analytics requests.

Tracking runs only on the production docs address after consent. Missing IDs, local development, and previews leave it off. The [privacy page](src/privacy.md) explains the choice; visitors can change it at the bottom of any page. The site loads Google's tag without sending manual events. No analytics package is required.

## License

[MIT](LICENSE)
