import {readFile,writeFile} from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const read = async name => JSON.parse(await readFile(new URL(`data/${name}.json`, root), 'utf8'));
const [papers,news,rows,registry,audit] = await Promise.all(['papers','industry-news','leaderboard','model-registry','benchmark-audit'].map(read));
const byId = new Map(papers.map(p=>[p.id,p]));
const esc = value => String(value ?? '—').replaceAll('|','\\|').replaceAll('\n',' ');
const link = (label,url) => `[${esc(label)}](${url})`;
let timeline = '# Industry Research News · 2026\n\n';
timeline += `Coverage: **${news.coverageStart}—${news.coverageEnd}**. **${news.entries.length}** complete company technical reports. Dates default to initial publication, with formal report releases labeled separately; month-only dates retain their actual precision. Inclusion requires an official company release and a complete technical document; affiliation alone is insufficient.\n\n`;
timeline += '[Model landscape](../docs/model-landscape-2026.md) · [Model reading notes](../docs/model-notes.md) · [Benchmark-to-paper mapping](../benchmark/leaderboard.md) · [Daily update policy](update-policy.md)\n\n';
for (const month of [...new Set(news.entries.map(x=>x.date.slice(0,7)))].sort().reverse()) {
  timeline += `## ${month}\n\n| Date | Company | Technical report | Technical focus |\n|---|---|---|---|\n`;
  for (const e of news.entries.filter(x=>x.date.startsWith(month))) {
    const p=byId.get(e.paperId);
    timeline += `| ${e.date}${e.dateType === 'official-report-release' ? ' (report release)' : ''} | ${esc(e.companies.join(' / '))} | ${link(p.name,e.reportEvidence.documentUrl)} | ${esc(e.highlight)} |\n`;
  }
  timeline += '\n';
}
timeline += '## Sources and coverage\n\nReport links lead to primary documents; official release evidence and inclusion decisions are recorded in [structured sources](../data/industry-news.json). Blogs and media are discovery aids, not substitutes for complete reports. Ordinary research papers remain in the paper catalog. Figure and Tesla have no qualifying report verified in this audit. Historical discovery updates are retained in [paper-updates.json](../data/paper-updates.json).\n\n';
timeline += '## Maintenance audit\n\n- [2026-12-07: initial import and subsequent updates](2026-12-07.md)\n- [Three-board verification audit](../data/benchmark-audit.json)\n- [Six resolved bibliography entries](../data/import-resolved.json)\n';
await writeFile(new URL('News/README.md',root),timeline);
let notes='# Model Reading Notes\n\nEach record separates methods, evaluation conditions, and interpretation limits. Sources include original abstracts, project pages, and explicitly identified paper tables; these notes do not claim independent reproduction.\n\n[Model landscape](model-landscape-2026.md) · [Complete paper catalog](../README.md#papers)\n\n';
for(const p of papers.filter(p=>p.analysis)) {
  const a=p.analysis;
  notes+=`## ${esc(p.name)}\n\n${link(p.title,p.paper)} · ${p.submitted} · ${esc(a.scope)}\n\n${a.approach}\n\n**Interpretation limits.** ${a.limits}\n\n`;
  for(const e of p.benchmarkEvidence || []) notes+=`- **${esc(e.benchmark)} / ${esc(e.model)}**: ${e.context} ${link('Original results',e.source)}\n`;
  notes+='\n'+a.sources.map((u,i)=>link(`Source ${i+1}`,u)).join(' · ')+'\n\n';
}
await writeFile(new URL('docs/model-notes.md',root),notes.trimEnd() + '\n');
let board='# Public Benchmark Results and Paper Registry\n\n';
board+=`Checked: ${audit.checkedAt}. RoboDojo: ${audit.coverage['robodojo-sim']} simulation / ${audit.coverage['robodojo-real']} real-world records; RoboTwin: ${audit.coverage.robotwin}; LIBERO community index: ${audit.coverage['libero-community']} records. LIBERO-family results checked against primary paper tables: ${audit.coverage['libero-primary-tables']}.\n\n`;
board+='**Evidence levels.** RoboDojo and RoboTwin records are official data snapshots, not results reproduced by this repository. The LIBERO community model index used here is not an official LIBERO leaderboard. Primary-table checks, unverified community values, and source conflicts are labeled separately.\n\n**Comparability.** Separate simulation/real-world, Agent/policy, single-task/cotraining, RGB/RGB-D, external goal images, and tactile replay. Preserve RoboDojo Score and SR separately; Agent averages exclude Open. Four-suite, three-suite, Long-only LIBERO, LIBERO-Plus and LIBERO-Occ results remain distinct. No aggregate ranking across incompatible protocols is constructed.\n\n';
const boardTitles = {robodojo: 'RoboDojo', robotwin: 'RoboTwin 2.0', libero: 'LIBERO', 'libero-pro': 'LIBERO-Pro', 'libero-plus': 'LIBERO-Plus'};
// Keep the reference order and include new protocols as soon as they have results.
for (const {id, name} of await read('benchmarks')) boardTitles[id] ??= name;
for(const [benchmark, title] of Object.entries(boardTitles)) {
  if (!rows.some(row => row.benchmarkId === benchmark)) continue;
  board+=`## ${title}\n\n`;
  for(const group of [...new Set(rows.filter(x=>x.benchmarkId===benchmark).map(x=>x.protocolGroup))]) {
    board+=`### ${group}\n\n| Model | Reported result | Paper / report | Status / conditions |\n|---|---|---|---|\n`;
    for(const e of rows.filter(x=>x.benchmarkId===benchmark && x.protocolGroup===group)) {
      const p=byId.get(e.paperId);
      let metrics = `${e.score}% · ${e.split}`;
      if (benchmark === 'robodojo') metrics = `${e.score} Score / ${e.successRate}% SR`;
      if (benchmark === 'robotwin' && Number.isFinite(e.details?.clean) && Number.isFinite(e.details?.randomized)) {
        metrics = `${e.score}% avg; ${e.details.clean}% C2C / ${e.details.randomized}% C2R`;
      }
      board+=`| ${esc(e.method)} | ${link(metrics,e.evidence)} | ${p ? link(p.name,e.paper || p.paper)+(e.paperRelation==='family_report' ? ' (family reference)' : '') : 'Exact paper unverified / see mapping below'} | ${esc(e.status)}; ${esc(e.notes)} |\n`;
    }
    board+='\n';
  }
}
board+='[Benchmark guide and remaining gaps](README.md) · [LIBERO table audit](../data/libero-table-audit.json)\n\n';
board+='## Complete model-to-paper mapping\n\nExact papers, family references, and unresolved versions are recorded separately. Direct links are retained for formal PDFs whose dates or other metadata remain unverified.\n\n| Benchmark | Model | Paper relationship | Source / open issue |\n|---|---|---|---|\n';
for(const m of registry) board+=`| ${m.benchmarkId} | ${esc(m.model)} | ${esc(m.paperRelation)} | ${m.paper ? link('Paper / report',m.paper) : esc(m.unresolvedReason || 'Formal report unverified')} |\n`;
board+='\n[Structured results](../data/leaderboard.json) · [Model registry](../data/model-registry.json) · [Official snapshots](../data/leaderboard-sources/) · [Verification audit](../data/benchmark-audit.json)\n';
await writeFile(new URL('benchmark/leaderboard.md',root),board);
console.log(`Rendered ${news.entries.length} company News, ${papers.filter(p=>p.analysis).length} notes and ${rows.length} benchmark rows.`);
