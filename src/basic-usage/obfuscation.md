# Obfuscation

First [create your configuration](/basic-usage/generating-configuration) and mark the names you want to transform using the selected [naming convention](/basic-usage/naming-conventions/naming-conventions).

Run the configuration check from the directory containing `.codefendrc.json`:

```bash
npx codefend --check
```

The check reports configuration issues, including unsafe input/output paths from v3.4.0. It does not test the generated program.

Then generate the output:

```bash
npx codefend --obfuscate
```

You can add a script to `package.json`:

```json
{
  "scripts": {
    "obfuscate": "codefend --obfuscate"
  }
}
```

and run:

```bash
npm run obfuscate
```

## Choose a disposable output directory

Codefend removes the configured output directory before generating it. Use a dedicated output that is separate from your input and contains no original files. Prefer sibling `source` and `generated` directories as shown in the configuration guide. Ensure the source exists before every run.

Do not set output to the source directory, an ancestor of the source, or a filesystem root. From v3.4.0, the CLI checks these paths before removing output. The configured output path stays unchanged; matching file and folder names inside it are still renamed.

For earlier versions, use the sibling layout above and avoid parser-matching names in the output path.

## Check the generated program

Inspect the generated source and mapping statistics, then build and run its tests. Matching is text-based and can affect strings, public interfaces, and paths. See [file handling](/distribution/build-and-deployment#cli-generate-source-before-your-build) for text and binary assets.

Use the [troubleshooting guide](/distribution/troubleshooting) when output differs from the original program. See the [command reference](/references/commands) for all CLI options.
