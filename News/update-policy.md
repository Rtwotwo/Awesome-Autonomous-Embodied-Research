# Daily Update Policy

Run daily at 12:06 Asia/Shanghai in this chat. All repository content must be in English: summaries, News, technical analysis, benchmark notes, UI labels, documentation, and daily audits. Translate discoveries before publication while preserving exact identifiers, URLs, scores, dates, and evidence status. User-facing chat reports may remain in Chinese.

Run `npm run collect`, then search ADFeed, Heart of Embodied Intelligence, Heart of Physical AI, QbitAI, Intelligent Driving and Embodied Data Mining (including its former name), and Synced (Jiqizhixin). Public mirrors may lag, throttle requests, or omit pages; report actual coverage. A pagination cap is an execution limit, not proof of complete coverage. Continue pagination or retain the unfinished retry window. Multilingual query keywords may be stored as Unicode escapes in source configuration or code.

## Catalog verification

- Media supply discovery leads. Promote papers, formal technical reports, and complete research white papers only after primary-source checks.
- Verify titles, full author lists, initial submissions, and revisions through arXiv, venues, author projects, or formal reports. Store media and discovery dates separately.
- Deduplicate by arXiv ID, DOI, or canonical title. Label historical backfill. Failed collection must never delete existing records.
- Mark abstract-only evidence as `evidenceLevel: abstract`; do not claim full-text review or experiment reproduction. Verify company attribution separately from report eligibility.
- Check arXiv Robotics and the [Robot-Use Agent collection](https://kairunwen.github.io/Awesome-Robot-Use-Agent/) for new agent harnesses, tool use, post-training, and real-robot evaluations. Verify each inclusion against the original paper and exact implementation.
- Confirm code links against the exact paper or model version and inspect the public implementation files. Use the standard GitHub badge for released core code, purple for a released component, gold for an explicit pending release, and gray for an official project repository without a verified implementation. Record the author source, relevant file paths, and any verified license in the code audit.
- Never infer datasets, metrics, or scores. Separate embodiments, splits, simulation/real-world settings, sensors, and test budgets.

Record a paper-specific English focus and a dataset review for every catalog entry. Use full names for research terms such as vision-language-action, while preserving official paper, model, and dataset names. Link each documented data use to its primary paper or official documentation and record the section, table, or page. Distinguish training, evaluation, simulation, analysis inputs, and new data releases. Display only verified dataset and benchmark names, separated by commas. Leave the display cell blank when no name is verified. Keep source locations and evidence limits in the structured review.

## Company News: complete technical reports only

News covers 2026-01-01 through the run date. Include complete reports formally released by major technology companies or established embodied-AI companies, including full model, system, platform, and safety technical reports. A qualifying document must have an official organizational release, accessible report body, substantive technical methods/system description, and evaluation or measured evidence with conditions. Record these checks in `reportEvidence`.

An arXiv upload, company affiliation, collaboration credit, implementation note, blog, model card, product announcement, or isolated research-method paper is insufficient by itself. Do not infer authors' employment or internship status. Ordinary method papers, academic collaborations, and benchmark papers remain in the paper catalog; exclusion from News does not imply a quality judgment. Preserve the decision and sources in the News audit.

`data/industry-news.json` is authoritative; `data/news.json` must match it entry for entry. General paper discovery belongs in the catalog and `paper-updates.json`, never as a replacement for company News. Use initial publication by default; distinguish formal-report release dates and preserve month/year precision. Never substitute media dates or PDF creation dates for unverified first-release dates. Reports without a verified release window remain catalog-only.

## Benchmark coverage and model analysis

Maintain both the benchmark resource catalog and the three model indexes. Each benchmark needs a primary paper, official project/code where available, task scale, metric, evaluation protocol, limitations, and sources. Distinguish benchmarks from simulators, datasets, and leaderboard indexes. Cover manipulation/generalization, long-horizon memory and household tasks, navigation/mobile manipulation, humanoid control, and robustness where primary evidence is available.

Run `npm run collect:benchmarks` to stage RoboDojo and RoboTwin candidates under `.local/leaderboard-candidates`. Successful collection does not publish them. Review source dates, protocols, Agent tracks, official stars, single-task/cotraining, sensors, and extra inputs before updating snapshots, scores, and the registry. Retain the last published snapshot on failure.

Use the official LIBERO project to define protocols; use community indexes only to discover papers. Mark scores `primary-table-checked` only after inspecting original tables, retaining training recipes, suite coverage, and model counts. Four-suite, three-suite, Long-only, and LIBERO-Plus results remain distinct. Never construct a ranking across incompatible recipes.

Record exact-paper mappings, family references, and unresolved checkpoints separately. Prioritize unresolved registry entries; do not assign a predecessor's report to a new model version. Cross-check arXiv titles and identifiers to prevent errors such as the Awomo/PatchWAM misattribution.

For each substantive model update, maintain `analysis.approach`, `limits`, `sources`, and `reviewedAt`. Distinguish latent prediction from explicit video generation, training supervision from inference inputs, and weight learning from tool/instruction edits. Keep `benchmarkEvidence`, the model landscape, and the benchmark guide consistent with structured data.

## State, audit, and publication

Start with a 14-day lookback and overlap seven days before the last successful date. Partial or failed coverage must not advance the success watermark. Stage candidates in `data/candidates.json`; only verified records enter the published catalog.

Update `News/YYYY-MM-DD.md` with queries, pages, candidate counts, additions, revisions, exclusions, duplicates, source limitations, and remaining checks. Merge same-day reruns while preserving the audit history.

Run `npm run readme`, `npm run validate`, `npm test`, and relevant syntax/UI checks. The generator updates README, the full News timeline, model notes, and benchmark indexes. Check generated files for drift and public content for untranslated Chinese. Preserve the reference AutoDrive layout.

Review the diff and commit only relevant changes. Push normally to `origin/main`, never force-push. If the remote advances, integrate and revalidate; preserve local results and report conflicts that cannot be resolved safely. Do not create empty commits. Verify the remote SHA and CI outcome, then report changes and remaining evidence gaps accurately.
