# Reflexus Knowledge Base

An English support reference for the Reflexus website and its six Mini Apps. The Markdown articles are the source for human readers and a future AI support feature.

Start with the [knowledge-base index](index.md) or the [app directory](overview/reflexus.md). Find official help at [Reflexus Support](https://reflexus.net/support).

## Repository layout

| Location | Contents |
| --- | --- |
| [index.md](index.md) and [llms.txt](llms.txt) | Human and machine-friendly entry points |
| [Overview](overview/reflexus.md), [apps](index.md#app-guides) and [guides](index.md#shared-support) | Canonical support articles |
| [reference/apps.json](reference/apps.json) | App names, historical aliases, launch links and support topics |
| [meta/sources.json](meta/sources.json) | Reviewed product revisions and first-party public sources |
| [AI integration guide](agents/ai-support-guide.md) and [evaluation cases](agents/evaluation.json) | Retrieval, citations, escalation and a future assistant test set |

## Build the retrieval files

From this directory, run these commands with Node.js 22 or newer.

```sh
node scripts/build-kb.mjs
node scripts/build-kb.mjs --check
```

The build writes `dist/reflexus-support.en.jsonl` and `dist/reflexus-support.en.manifest.json`. The JSONL contains one record per support article section. The manifest lists the products and documents and gives the SHA-256 of the JSONL. The build reads only this directory and requires no package install, network access, credentials or embedding service.

## Integrate with support

Filter by the product ID when the app is known. Use the chunk’s `id` and `citation` when grounding an answer. Resolve the `sourceIds` in the source register. The integration guide and test cases are for the future support implementation. The corpus currently works as documentation and a local retrieval export.

## Update the knowledge base

1. Check the app’s current behavior and official help page. Record the exact reviewed revision and source files in [the source register](meta/sources.json).
2. Edit the relevant Markdown. Keep section headings stable where practical so existing citation IDs continue to resolve. Use English wording a user can search for.
3. Update any affected [evaluation cases](agents/evaluation.json), rebuild, and run the check. See the [file format](meta/format.md) for frontmatter and record fields.
4. Treat checkout deployment, legal text and safety guidance as higher-risk changes. Confirm any changed prices or availability with the current app and label uncertainty explicitly. Keep user data, keys, payment recipient addresses, internal exam material and deployment secrets out of the retrieval corpus.
