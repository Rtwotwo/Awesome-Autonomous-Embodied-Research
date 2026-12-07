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

GitHub Actions validates every main push and pull request. A manual Pages workflow is supplied; enable GitHub Pages with Actions before deploying. The repository homepage remains usable as a GitHub README without Pages.

## Data limitations

The initial catalog is an abstract-level index, not a systematic review. Official code release states and company affiliations require separate checks. No PDF or translated PDF from the personal collection is published. The leaderboard starts empty until protocol-compatible, sourced results are reviewed.
