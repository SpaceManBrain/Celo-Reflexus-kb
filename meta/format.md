# Knowledge-base formats

## Article metadata

The article directories are `overview/`, `apps/` and `guides/`. Their Markdown files use the same narrow YAML frontmatter format. The AI integration guide uses the format with an AI audience and sits outside these directories.

| Field | Meaning |
| --- | --- |
| `id` | Stable lowercase document identifier. |
| `title` | Human-readable article title. |
| `description` | A short description of the article. |
| `language` | `en` for this corpus. |
| `product` | An ID from [the app registry](../reference/apps.json). Use `reflexus` for cross-app topics. |
| `audience` | `both` for indexed articles or `ai` for the integration guide. |
| `reviewed` | Source review date in ISO calendar format. |
| `sources` | JSON-style string array of IDs from [the source register](sources.json). |
| `tags` | JSON-style string array of words people might use to find the article. |

Start each retrievable topic with a level-two heading. Each numbered step, table or subordinate heading belongs to the surrounding topic. Keep a topic self-contained. If a safety qualification applies to a step, keep it in the same topic.

## Retrieval record

Each UTF-8 JSONL line contains `id`, `documentId`, `product`, `language`, `title`, `description`, `heading`, `text`, `citation`, `reviewed`, `sourceIds`, `keywords`, `launchUrl` and `supportUrl`. A citation has a repository-relative Markdown path and an anchor. For example, `apps/daily-bread.md#purchase-and-restore` identifies the article section used by the assistant.

The build normalizes the heading into an anchor and uses it with the document ID to make a stable record ID. The manifest records schema version, corpus digest and counts. Resolve the relative citation against the final public KB URL only if that location is authorized. Until publishing a KB URL, use the official help URL or refer to the article internally.

## Provenance

Repository entries in the source register list the exact reviewed commit and project-relative files. Web sources list their first-party URLs. The review date is the date a source was examined. It is not a guarantee of activation, on-chain status or listing on that date. Recheck live configuration for account-specific claims.

Evaluation cases declare intended content and citations. The build checks that every expected chunk exists. Run the cases against the future assistant to evaluate actual retrieval and responses.
