# Architecture

The website and README share the same JSON catalog. The initial frontend, color palette, typography, cards, filtering, bookmarks, detail dialog and README tables are adapted from Awesome Autonomous Driving Research.

| Layer | Files | Responsibility |
|---|---|---|
| Catalog | `data/papers.json` | Reviewed identities, dates, summaries and evidence levels |
| Resources | `data/datasets.json`, `data/benchmarks.json` | Official datasets and separate evaluation protocols |
| Discovery | `scripts/collect.py`, `config/sources.json` | Paginated arXiv and public media candidates |
| Provenance | `data/import-audit.json`, `data/discovery-runs/` | Import corrections, per-run page evidence and errors |
| State | `data/discovery-state.json` | Per-source success watermarks and retry windows |
| Presentation | `scripts/render_readme.mjs`, `assets/`, `index.html` | Deterministic README and static website |
| Quality | `scripts/validate.py`, `tests/` | Schema/provenance checks and collector regression tests |

## Local use

Requires Python 3.10+ and Node.js 20+. There are no third-party runtime packages or API keys.

```sh
npm run readme
npm run validate
npm test
npm run serve
# http://127.0.0.1:8000
npm run collect
python scripts/collect.py --source adfeed
```

The collector stages candidates only. The daily Codex task reviews primary sources, updates the catalog and news, validates and publishes. Public WeChat mirrors are partial sources; authenticated/private WeChat APIs are not configured. A failure is recorded instead of inventing a successful update. Local scheduling requires Codex and the computer to be available; missed/offline runs need catch-up using the saved windows.

GitHub Actions validates every main push and pull request. GitHub Pages uses GitHub Actions and republishes website and catalog changes on main after validation. The deployment workflow can also run manually. The repository homepage remains usable as a GitHub README without Pages.

## Data limitations

The initial catalog is an abstract-level index, not a systematic review. Official code release states and company affiliations require separate checks. No PDF or translated PDF from the personal collection is published. Published leaderboard records distinguish official snapshots, primary-table checks, community leads, and unresolved source conflicts.


## Research curation and benchmark ingestion

- `data/industry-news.json`: complete official company technical reports with document, release, section, and scope evidence; `data/news.json` is its homepage projection.
- `data/model-registry.json`: benchmark model/checkpoint identities with exact, family-reference and unresolved mappings.
- `data/leaderboard.json`: protocol-separated scores; unknown seeds remain null with a note; source-reported numbers are never described as locally reproduced.
- `data/leaderboard-sources/`: normalized factual snapshots with origin and retrieval date. Narrative annotations stay linked to the source.
- `papers[].analysis`: reviewed approach, limitations, evidence scope and source links; `benchmarkEvidence` binds paper notes to the corresponding result records.
- `refresh_leaderboards.py` uses bounded network calls, input validation and atomic candidate writes. It does not promote external data directly to published results.
- `render_research.mjs` deterministically generates the News timeline, model notes and complete benchmark registry from JSON. No runtime framework or npm dependencies are required.

The benchmark guide is generated from resource protocols and limitations. Validation enforces English publication content and formal-report News evidence; raw discovery candidates are retained separately from reader-facing content. News scope decisions are auditable in `data/news-scope-audit.json`.

`sync_research.mjs` derives News cards and paper-level benchmark evidence before rendering. `render_benchmarks.mjs` generates the protocol guide. CI verifies all derived documents and data projections remain deterministic.
