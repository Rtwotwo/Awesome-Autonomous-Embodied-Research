import { readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dataStatuses, groupData } from '../assets/paper-data.js';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const readJson = async (name) => JSON.parse(await readFile(join(root, 'data', name), 'utf8'));
const [papers, datasets, benchmarks, industryNews] = await Promise.all([
  readJson('papers.json'), readJson('datasets.json'), readJson('benchmarks.json'), readJson('industry-news.json')
]);

const tracks = [
  ['humanoid', 'Humanoid and Whole-Body Control'],
  ['vla', 'Vision-Language-Action Models'],
  ['world-model', 'Embodied World Models'],
  ['rsi', 'Robot Learning and Self-Improvement'],
  ['data-perception', 'Data, Perception and Navigation']
];
const datasetCategories = [
  'Robot Demonstrations and Human Video',
  'Cross-Embodiment Data',
  'Simulation and Synthetic Data'
];
const benchmarkCategories = [
  'Manipulation and Generalization',
  'Long-Horizon and Memory',
  'Embodied Navigation',
  'Simulation and Robustness',
  'Humanoid and Whole-Body Control',
  'Household and Mobile Manipulation',
  'Real-World Evaluation'
];
const anchor = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const iconText = {
  method: '\u{1F9E0}', year: '\u{1F5D3}\uFE0F', tags: '\u{1F3F7}\uFE0F',
  paper: '\u{1F4C4}', github: '\u{1F4BB}', project: '\u{1F310}',
  dataset: '\u{1F30D}'
};
const dash = '\u2014';
const esc = (value) => String(value ?? '').replaceAll('|', '\\|');
const html = (value) => esc(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const icon = (emoji, url, title) => url ? `[${emoji}](${url} "${title}")` : dash;
const attr = (value) => html(value).replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const resourceIcon = (name, url, title) => url
  ? `<a href="${attr(url)}" title="${attr(title)}"><img src="assets/icons/${name}.svg" alt="${attr(title)}" width="28" height="24"></a>`
  : '';
const paperResources = (paper) => {
  const repo = paper.githubRepo || paper.code;
  const state = paper.codeStatus === 'pending' ? 'pending'
    : paper.codeScope === 'partial' ? 'partial'
    : paper.codeStatus === 'released' ? 'released' : 'project-only';
  const glyph = state === 'pending' ? 'github-pending'
    : state === 'partial' ? 'github-partial' : 'github';
  const description = {
    pending: 'GitHub — code pending', partial: 'GitHub — partial code release',
    released: 'GitHub — code released', 'project-only': 'GitHub — project repository; no verified implementation'
  }[state];
  const canonical = (url) => (url || '').replace(/\/$/, '').toLowerCase();
  const project = paper.project && canonical(paper.project) !== canonical(repo) ? paper.project : null;
  return [resourceIcon('paper', paper.paper, 'Read paper'),
    resourceIcon(glyph, repo, description), resourceIcon('project', project, 'Official project page')]
    .filter(Boolean).join('&nbsp;');
};
const resources = (item) => [
  icon(iconText.dataset, item.homepage, 'Dataset homepage'),
  icon(iconText.paper, item.paper, 'Paper'),
  icon(iconText.github, item.code, 'Dataset, download, or code')
].filter((value) => value !== dash).join(' ');

const reviewDate = process.env.CATALOG_REVIEW_DATE || papers.map(p => p.verifiedAt).sort().at(-1);
const trackAnchor = (title) => title.toLowerCase().replace(/&/g, '').replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');
let readme = '<p align="center"><img src="assets/branding/embodied-research-logo.svg" alt="Embodied Research — Awesome Autonomous Embodied Research" width="360"></p>\n\n';
readme += '<p align="center"><strong>A research map for embodied intelligence.</strong><br><sub>Explore papers, implementations, datasets, and evaluation benchmarks.</sub></p>\n\n';
readme += `<p align="center"><strong>${papers.length}</strong> papers &nbsp;·&nbsp; <strong>${datasets.length}</strong> datasets &nbsp;·&nbsp; <strong>${benchmarks.length}</strong> benchmarks<br><sub>Updated ${reviewDate} · Primary metadata checked · Source-linked model notes</sub></p>\n\n`;
readme += '<p align="center"><a href="#industry-research-news">News</a> &nbsp;/&nbsp; <a href="#papers">Papers</a> &nbsp;/&nbsp; <a href="#public-datasets">Datasets</a> &nbsp;/&nbsp; <a href="#public-evaluation-benchmarks">Benchmarks</a> &nbsp;/&nbsp; <a href="#leaderboard">Leaderboard</a> &nbsp;/&nbsp; <a href="CONTRIBUTING.md">Contribute</a></p>\n\n';
readme += '## Industry Research News\n\n';
readme += '[2026 company technical reports](News/README.md) · [Model analysis](docs/model-landscape-2026.md) · Blogs are discovery sources, not research entries.\n\n';
readme += `<details open>\n<summary><strong>Company technical reports</strong> · ${industryNews.entries.length} complete reports</summary>\n\n`;
readme += '**On our radar** · ' + industryNews.watchlist.map(html).join(' · ') + '\n\n';
readme += `<sub>Since ${html(industryNews.coverageStart)} · Complete official reports link to a research track. Ordinary method papers remain in the catalog. Dates use the first arXiv submission or the labeled official release date.</sub>\n\n`;
const newsPapers = new Map(papers.map(p => [p.id, p]));
const newsItems = [...industryNews.entries]
  .sort((a, b) => b.date.localeCompare(a.date) || (a.paperId ?? a.name).localeCompare(b.paperId ?? b.name));
const newsTable = (items) => {
  let table = '| Date | Company | Research highlight | Links |\n|:---|:---|:---|:---:|\n';
  for (const item of items) {
    const companies = item.companies.map(html).join(' · ');
    const paper = newsPapers.get(item.paperId);
    if (!paper) throw new Error(`Industry news references unknown paper: ${item.paperId}`);
    const trackTitle = tracks.find(([id]) => id === paper.track)?.[1];
    if (!trackTitle) throw new Error(`Industry news references unknown track: ${paper.track}`);
    const dateLabel = item.dateType === 'official-report-release' ? '<br><sub>Report release</sub>' : '';
    const seriesLabel = item.reportEvidence?.kind ? `${html(item.reportEvidence.kind)} · ` : '';
    table += `| ${item.date}${dateLabel} | **${companies}** | [**${html(paper.name)}**](#${trackAnchor(trackTitle)})<br><sub>${seriesLabel}${html(item.highlight)}</sub> | ${paperResources(paper)} |\n`;
  }
  return table + '\n';
};
readme += newsItems.length ? newsTable(newsItems) : 'Company affiliations and formal-report status are reviewed separately; no unverified company reports are listed.\n\n';
readme += '<sub>[Sources & coverage](data/industry-news.json) · Watchlist membership does not imply a verified paper entry.</sub>\n\n';
readme += '</details>\n\n';
readme += '[Current model landscape](docs/model-landscape-2026.md) · [Per-paper technical notes](docs/model-notes.md) · [Three-benchmark paper registry](benchmark/leaderboard.md)\n\n';
readme += '## Research Tracks\n\n';
const trackLabels = ['Humanoid Control','Vision-Language-Action Models','World Models','Robot Learning and Self-Improvement','Data and Perception'];
readme += '| ' + tracks.map(([,title],i)=>`[**${trackLabels[i]}**](#${trackAnchor(title)})`).join(' | ') + ' |\n';
readme += '|:---:|:---:|:---:|:---:|:---:|\n';
readme += '| ' + tracks.map(([track])=>`${papers.filter(p=>p.track===track).length} papers`).join(' | ') + ' |\n\n';
readme += '<details>\n<summary><strong>Resource Guide</strong> · Datasets, evaluation protocols, and tools</summary>\n\n';
readme += 'Humanoid control covers locomotion and whole-body skills. Other tracks cover vision-language-action models, robot learning and self-improvement, data, spatial perception, and navigation.\n\n';
readme += '**Datasets** · ' + datasetCategories.map(title=>`[${title}](#${anchor(title)})`).join(' · ') + '\n\n';
readme += '**Benchmarks** · ' + benchmarkCategories.filter(category=>benchmarks.some(b=>b.category===category)).map(title=>`[${title}](#${anchor(title)})`).join(' · ') + '\n\n';
readme += '[Import audit](data/import-audit.json) · [Pending sources](data/pending.json) · [Daily update policy](News/update-policy.md) · [License](#license)\n\n</details>\n\n';
readme += '## Papers\n\n';
readme += '![Paper](assets/icons/paper.svg) Paper · ![GitHub](assets/icons/github.svg) GitHub · ![Project](assets/icons/project.svg) Project · ![Pending](assets/icons/github-pending.svg) Pending · ![Partial](assets/icons/github-partial.svg) Partial. Missing links are omitted.\n\n';
readme += '<sub>Newest first · 2024 and earlier grouped together · Focus describes the contribution of each paper. Dataset and benchmark entries link to primary sources and identify how each paper uses them. Open a source or the website reading note to check the cited section, table, or page.</sub>\n\n';

for (const [track, title] of tracks) {
  const trackPapers = papers.filter((item) => item.track === track);
  const codeCount = trackPapers.filter((paper) => paper.openSource && paper.code).length;
  readme += `### ${title}\n\n`;
  readme += `_${trackPapers.length} papers; ${codeCount} with a verified public code link._\n\n`;
  const years = [...new Set(trackPapers.filter(p => p.year > 2024).map(p => p.year))].sort((a, b) => b - a);
  const groups = years.map(year => ({ label: String(year), items: trackPapers.filter(p => p.year === year), open: year === years[0] }));
  const earlier = trackPapers.filter(p => p.year <= 2024);
  if (earlier.length) groups.push({ label: '2024 and earlier', items: earlier, open: false });
  for (const group of groups) {
    readme += `<details${group.open ? ' open' : ''}>\n<summary><strong>${group.label}</strong> · ${group.items.length} papers</summary>\n\n`;
    readme += '| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |\n';
    readme += '|---|---|---|---|:---:|\n';
    for (const paper of group.items) {
      const yearVenue = paper.venue === String(paper.year) ? String(paper.year) : esc(paper.venue);
      const methodTitle = `**${esc(paper.name)}**` + (paper.name === paper.title ? '' : `<br><sub>${html(paper.title)}</sub>`);
      const focus = html(paper.focus);
      const review = paper.datasetReview;
      const listedData = groupData(paper).map(({label, items}) =>
        `<sub><strong>${label}</strong> · ${items.map(item =>
          `<a href="${attr(item.source)}" title="${attr(item.location)}">${html(item.name)}</a>`
        ).join(', ')}</sub>`);
      if (review.status !== 'documented') {
        listedData.push(`<sub>${html(dataStatuses[review.status])}${review.notes ? `: ${html(review.notes)}` : ''}</sub>`);
      }
      readme += `| ${methodTitle} | ${yearVenue} | ${focus} | ${listedData.join('<br>')} | ${paperResources(paper)} |\n`;
    }
    readme += '\n</details>\n\n';
  }
}

readme += '## Public Datasets\n\n';
readme += 'Dataset access terms and releases follow the original providers. The source and inspiration repositories are listed in Acknowledgements.\n\n';
for (const category of datasetCategories) {
  const items = datasets.filter((item) => item.category === category);
  if (!items.length) continue;
  readme += `### ${category}\n\n_${items.length} datasets._\n\n`;
  readme += '| Dataset / Method and Paper Title | Task | Scale | Access | Resources |\n';
  readme += '|---|---|---|---|:---:|\n';
  for (const item of items) {
    const nameTitle = `**${esc(item.name)}**<br><sub>${html(item.paperTitle)}</sub>`;
    readme += `| ${nameTitle} | ${esc(item.task)} | ${esc(item.scale)} | ${esc(item.access)} | ${resources(item)} |\n`;
  }
  readme += '\n';
}

readme += '## Public Evaluation Benchmarks\n\n';
readme += 'Benchmarks are grouped by evaluation protocol and research task; scores from different protocols remain separate. See the [benchmark guide](benchmark/README.md) for task scales, protocol boundaries, and source-linked limitations.\n\n';
for (const category of benchmarkCategories) {
  const items = benchmarks.filter((item) => item.category === category);
  if (!items.length) continue;
  readme += `### ${category}\n\n_${items.length} benchmark${items.length === 1 ? '' : 's'}._\n\n`;
  readme += '| Benchmark | Track | Evaluation Setting | Primary Metric | Resources |\n|---|---|---|---|:---:|\n';
  for (const item of items) {
    const links = [
      icon(iconText.dataset, item.homepage, 'Benchmark homepage'),
      icon(iconText.paper, item.paper, 'Paper'),
      icon(iconText.github, item.code, 'Code')
    ].filter((value) => value !== dash).join(' ');
    readme += `| **${esc(item.name)}** | ${esc(item.track)} | ${esc(item.setting)} | ${esc(item.primaryMetric)} | ${links} |\n`;
  }
  readme += '\n';
}

readme += '\n## Leaderboard\n\n';
readme += 'Benchmark results are stored in [data/leaderboard.json](data/leaderboard.json). Each entry preserves its evaluation protocol, data split, and reproducibility evidence. Results from incompatible protocols are not ranked together.\n\n';
readme += '[Browse protocol-separated results and all model mappings](benchmark/leaderboard.md). RoboDojo and RoboTwin use official snapshots. LIBERO community leads are labeled separately from rows checked against primary tables.\n\n';
readme += '## License\n\nThe catalog and website use the [Apache License 2.0](LICENSE). Original papers and datasets retain their own licenses.\n';
readme += '\n## Acknowledgements\n\n';
readme += 'Layout and frontend adapted from [Awesome Autonomous Driving Research](https://github.com/Rtwotwo/Awesome-Autonomous-Driving-Research). Initial discovery is based on the owner-provided Humaniod Robotics bibliography; records are checked against primary metadata. ADFeed and public media archives supply discovery leads, not verification evidence. See [NOTICE](NOTICE).\n';

await writeFile(join(root, 'README.md'), readme, 'utf8');
console.log(`Rendered README for ${papers.length} papers, ${datasets.length} datasets, and ${benchmarks.length} benchmarks.`);
