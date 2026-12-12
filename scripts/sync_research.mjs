import {readFile, writeFile} from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const read = async name => JSON.parse(await readFile(new URL(`data/${name}.json`, root), 'utf8'));
const write = async (name, value) => writeFile(new URL(`data/${name}.json`, root), JSON.stringify(value, null, 2) + '\n');
const [papers, industry, rows] = await Promise.all(['papers', 'industry-news', 'leaderboard'].map(read));
const byId = new Map(papers.map(p => [p.id, p]));
const news = industry.entries.map(item => {
  const paper = byId.get(item.paperId);
  if (!paper || item.publicationType !== 'company-technical-report' || !item.reportEvidence?.documentUrl) {
    throw new Error(`Invalid technical-report News entry: ${item.paperId}`);
  }
  return {id: `industry-${paper.id}`, paperId: paper.id, title: paper.name,
    published: item.date, discovered: item.verifiedAt, type: 'technical-report',
    reportKind: item.reportEvidence.kind, url: item.reportEvidence.documentUrl,
    summary: item.highlight, company: item.companies.join(' / '), dateType: item.dateType,
    sources: item.sources};
});
for (const paper of papers) {
  const evidence = rows.filter(r => r.paperId === paper.id).map(row => {
    const dateLabel = row.id.includes(':primary:') ? 'paper date'
      : row.benchmarkId === 'libero' ? 'index snapshot' : 'board update';
    let context = `${row.score} ${row.metric}; ${row.protocolGroup}; ${row.status}; ${dateLabel} ${row.date}.`;
    if (row.benchmarkId === 'robodojo') context += ` Full success rate: ${row.successRate}%.`;
    if (row.benchmarkId === 'robotwin' && Number.isFinite(row.details?.clean) && Number.isFinite(row.details?.randomized)) {
      context += ` C2C ${row.details.clean}%, C2R ${row.details.randomized}%.`;
    }
    if (row.paperRelation === 'family_report') context += ' Family reference only; not the exact checkpoint described in this paper.';
    if (row.paper && /v\d+$/.test(row.paper)) context += ` Version-specific report: ${row.paper}.`;
    if (row.notes) context += ` ${row.notes}`;
    return {benchmark: row.benchmarkId, model: row.method, context, source: row.evidence};
  });
  if (evidence.length) paper.benchmarkEvidence = evidence;
  else delete paper.benchmarkEvidence;
}
await write('news', news);
await write('papers', papers);
console.log(`Synchronized ${news.length} report cards and benchmark evidence for ${papers.length} papers.`);
