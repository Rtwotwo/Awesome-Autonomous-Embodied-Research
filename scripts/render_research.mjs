import {readFile,writeFile} from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const read = async name => JSON.parse(await readFile(new URL(`data/${name}.json`, root), 'utf8'));
const [papers,news,rows,registry,audit] = await Promise.all(['papers','industry-news','leaderboard','model-registry','benchmark-audit'].map(read));
const byId = new Map(papers.map(p=>[p.id,p]));
const esc = value => String(value ?? '—').replaceAll('|','\\|').replaceAll('\n',' ');
const link = (label,url) => `[${esc(label)}](${url})`;
let timeline = '# Industry Research News · 2026\n\n';
timeline += `覆盖窗口 **${news.coverageStart}—${news.coverageEnd}**，已核验 **${news.entries.length}** 条公司论文／正式报告。以原始首发为默认日期，正式报告发布日期另行标注；仅知月份时保留月份精度。公司参与的合作论文会在公司名称或来源中注明。\n\n`;
timeline += '[模型技术分析](../docs/model-landscape-2026.md) · [逐篇阅读要点](../docs/model-notes.md) · [榜单与论文映射](../benchmark/leaderboard.md) · [每日维护规范](update-policy.md)\n\n';
for (const month of [...new Set(news.entries.map(x=>x.date.slice(0,7)))].sort().reverse()) {
  timeline += `## ${month}\n\n| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |\n|---|---|---|---|\n`;
  for (const e of news.entries.filter(x=>x.date.startsWith(month))) {
    const p=byId.get(e.paperId);
    timeline += `| ${e.date}${e.dateType === 'official-report-release' ? '（报告发布）' : ''} | ${esc(e.companies.join(' / '))} | ${link(p.name,p.paper)} | ${esc(e.highlight)} |\n`;
  }
  timeline += '\n';
}
timeline += '## 来源与覆盖边界\n\n论文与报告链接指向原文；公司归属、正式发布证据见 [结构化来源](../data/industry-news.json)。博客和公众号只用于发现与核对，不作为论文条目。Figure、Tesla 本轮未核实到满足条件的正式报告，不以产品新闻填充。历史论文保留在论文目录，原始论文更新归档见 [paper-updates.json](../data/paper-updates.json)。\n\n';
timeline += '## 维护审计\n\n- [2026-12-07：初始导入与本次补全](2026-12-07.md)\n- [三榜核验记录](../data/benchmark-audit.json)\n- [初始书目六项补全](../data/import-resolved.json)\n';
await writeFile(new URL('News/README.md',root),timeline);
let notes='# Model Reading Notes\n\n每条记录区分方法、评测条件和解释边界。来源为原始摘要、项目及注明的论文表格；这不是独立实验复现。\n\n[技术路线综述](model-landscape-2026.md) · [完整论文目录](../README.md#papers)\n\n';
for(const p of papers.filter(p=>p.analysis)) {
  const a=p.analysis;
  notes+=`## ${esc(p.name)}\n\n${link(p.title,p.paper)} · ${p.submitted} · ${esc(a.scope)}\n\n${a.approach}\n\n**解释边界。** ${a.limits}\n\n`;
  for(const e of p.benchmarkEvidence || []) notes+=`- **${esc(e.benchmark)} / ${esc(e.model)}**：${e.context} ${link('原始结果',e.source)}\n`;
  notes+='\n'+a.sources.map((u,i)=>link(`来源 ${i+1}`,u)).join(' · ')+'\n\n';
}
await writeFile(new URL('docs/model-notes.md',root),notes.trimEnd() + '\n');
let board='# Public Benchmark Results and Paper Registry\n\n';
board+=`核验日期：${audit.checkedAt}。RoboDojo ${audit.coverage['robodojo-sim']} 条仿真 / ${audit.coverage['robodojo-real']} 条真机；RoboTwin ${audit.coverage.robotwin} 条；LIBERO 社区汇总 ${audit.coverage['libero-community']} 条，其中 ${audit.coverage['libero-primary-tables']} 条已对照原文表格。\n\n`;
board+='**来源层级。** RoboDojo、RoboTwin 是官方数据快照，不代表本仓库复现。LIBERO 官方项目不提供本次所用持续模型总榜；社区汇总仅用于发现论文。原文已核对、社区待核验、数字冲突分别标记。\n\n**可比性。** 仿真/真机、Agent/策略、单任务/共同训练、RGB/RGB-D、额外目标图像和触觉回放分组。RoboDojo Score 与 SR 分别保留；Agent 均值不含 Open。LIBERO 四套、三套、Long 单套及 LIBERO-Plus 不混排。不重新制造跨协议总排名。\n\n';
for(const benchmark of ['robodojo','robotwin','libero']) {
  board+=`## ${benchmark.toUpperCase()}\n\n`;
  for(const group of [...new Set(rows.filter(x=>x.benchmarkId===benchmark).map(x=>x.protocolGroup))]) {
    board+=`### ${group}\n\n| Model | Reported result | Paper / report | Status / conditions |\n|---|---|---|---|\n`;
    for(const e of rows.filter(x=>x.benchmarkId===benchmark && x.protocolGroup===group)) {
      const p=byId.get(e.paperId);
      const metrics=benchmark==='robodojo' ? `${e.score} Score / ${e.successRate}% SR` : benchmark==='robotwin' ? `${e.score}% avg; ${e.details.clean}% C2C / ${e.details.randomized}% C2R` : `${e.score}% · ${e.split}`;
      board+=`| ${esc(e.method)} | ${link(metrics,e.evidence)} | ${p ? link(p.name,p.paper)+(e.paperRelation==='family_report' ? '（系列参考）' : '') : '精确论文待核验 / 见下方映射'} | ${esc(e.status)}; ${esc(e.notes)} |\n`;
    }
    board+='\n';
  }
}
board+='## Complete model-to-paper mapping\n\n精确论文、家族参考及尚未核实版本分别保存；有正式 PDF 但日期等元数据仍待核实的项目也保留直接入口。\n\n| Benchmark | Model | Paper relationship | Source / open issue |\n|---|---|---|---|\n';
for(const m of registry) board+=`| ${m.benchmarkId} | ${esc(m.model)} | ${esc(m.paperRelation)} | ${m.paper ? link('论文 / 报告',m.paper) : esc(m.unresolvedReason || '正式报告尚待核验')} |\n`;
board+='\n[结构化成绩](../data/leaderboard.json) · [模型映射](../data/model-registry.json) · [官方快照](../data/leaderboard-sources/) · [核验说明](../data/benchmark-audit.json)\n';
await writeFile(new URL('benchmark/leaderboard.md',root),board);
console.log(`Rendered ${news.entries.length} company News, ${papers.filter(p=>p.analysis).length} notes and ${rows.length} benchmark rows.`);
