# Contributing

Edit `data/papers.json`, then run `npm run readme`, `npm run validate` and `npm test`.

Each paper needs a primary URL, complete authors, first submission date, research track, concise summary and evidence level. Use arXiv/DOI identity to deduplicate. Preserve original dates when adding old work. Mark abstract-only notes explicitly. A repository link is not proof of released implementation; verify executable source before setting `openSource: true`. Leave unknown metrics empty.

Discovery candidates go to `data/candidates.json`. Media and public WeChat mirrors provide leads; retrieve the original paper before adding a candidate to the catalog. Do not paste private PDFs or local file paths into public data.

Run `npm run collect` for incremental discovery. Source failures remain in the audit and retain their retry windows. See [update policy](News/update-policy.md) and [architecture](docs/architecture.md).
