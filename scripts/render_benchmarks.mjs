import {readFile, writeFile} from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const read = async name => JSON.parse(await readFile(new URL(`data/${name}.json`, root), 'utf8'));
const [benchmarks, registry, rows, audit] = await Promise.all(['benchmarks', 'model-registry', 'leaderboard', 'benchmark-audit'].map(read));
const escape = value => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
const unresolved = registry.filter(m => m.paperRelation === 'unresolved');
const liberoCommunitySource = (await read('leaderboard-sources/libero-community')).source;
const libero = rows.filter(r => r.benchmarkId === 'libero' && r.sourceData === liberoCommunitySource);
let output = '# Benchmark Guide\n\n';
output += `Checked ${audit.checkedAt}. This catalog covers **${benchmarks.length} evaluation resources** across manipulation, household tasks, memory, navigation, humanoid control, robustness, and real-world evaluation. It is a source-linked coverage map, not an exhaustive claim about every robotics benchmark.\n\n`;
output += '[Protocol-separated results and model mappings](leaderboard.md) · [Model landscape](../docs/model-landscape-2026.md) · [Verification audit](../data/benchmark-audit.json)\n\n';
output += '## What the results cover\n\n';
output += `The published snapshots contain ${audit.coverage['robodojo-sim']} RoboDojo simulation records, ${audit.coverage['robodojo-real']} real-world records, and ${audit.coverage.robotwin} RoboTwin records. All rows in the retrieved official snapshots are represented. Of ${libero.length} LIBERO community-discovered records, ${libero.filter(r => r.status === 'primary-table-checked').length} have primary experimental table checks, ${libero.filter(r => r.status === 'source-conflict').length} retain source conflicts, and ${libero.filter(r => r.status === 'community-unverified').length} remain unverified.\n\n`;
output += 'RoboDojo and RoboTwin provide official model boards. LIBERO defines benchmark protocols; the community index used for discovery is not an official overall model ranking. Other resources below have protocol documentation, but no new model-score snapshot is claimed for them. A benchmark resource, simulator platform, challenge edition, and model-score index are distinct objects.\n\n';
output += '## Protocol map\n\n';
for (const category of [...new Set(benchmarks.map(b => b.category))]) {
  output += `### ${category}\n\n| Resource | Scope / scale | Metric |\n|---|---|---|\n`;
  for (const b of benchmarks.filter(b => b.category === category)) {
    output += `| [${escape(b.name)}](${b.homepage}) | ${escape(b.scale)} | ${escape(b.primaryMetric)} |\n`;
  }
  output += '\n';
}
output += '## Evaluation details\n\n';
for (const b of benchmarks) {
  output += `### ${b.name}\n\n[Paper / report](${b.paper})${b.code ? ` · [Official code](${b.code})` : ''} · ${b.resourceType}\n\n${b.description}\n\n**Protocol.** ${b.setting}\n\n**Limits.** ${b.limitations}\n\n${b.protocolSources.map((url, i) => `[Source ${i + 1}](${url})`).join(' · ')}\n\n`;
}
output += `## Remaining exact-report gaps\n\n${unresolved.length} model identities still have no verified exact report. Family references and report links with unresolved checkpoint/date metadata are labeled separately in the full registry. A visible board entry or released checkpoint does not establish a formal report.\n\n| Benchmark | Model | Open evidence question |\n|---|---|---|\n`;
for (const m of unresolved) output += `| ${m.benchmarkId} | ${escape(m.model)} | ${escape(m.unresolvedReason)} |\n`;
output += '\nFollow-up checks prioritize these identities and source conflicts. No missing report is filled with a predecessor solely to make the table look complete.\n';
await writeFile(new URL('benchmark/README.md', root), output);
console.log(`Rendered benchmark guide for ${benchmarks.length} resources and ${unresolved.length} unresolved model reports.`);
