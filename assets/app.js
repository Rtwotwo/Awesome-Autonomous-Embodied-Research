import { paperTopics } from './paper-data.js';
import { codeRelease, codeReleaseLabels } from './code-release.js';

const paths = {
  papers: 'data/papers.json',
  datasets: 'data/datasets.json',
  benchmarks: 'data/benchmarks.json',
  leaderboard: 'data/leaderboard.json'
};

const state = { papers: [], datasets: [], benchmarks: [], leaderboard: [], track: 'all', query: '' };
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
const $ = (selector) => document.querySelector(selector);
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

async function loadData() {
  const [papers, datasets, benchmarks, leaderboard] = await Promise.all(
    Object.values(paths).map(async (path) => {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Unable to load ${path}`);
      return response.json();
    })
  );
  state.papers = papers;
  state.datasets = datasets;
  state.benchmarks = benchmarks;
  state.leaderboard = leaderboard;
}

function renderMetrics() {
  const latest = Math.max(...state.papers.map((paper) => paper.year));
  $('#heroMetrics').innerHTML = [
    [state.papers.length, 'CURATED PAPERS'],
    [state.benchmarks.length, 'PUBLIC BENCHMARKS'],
    [state.datasets.length, 'PUBLIC DATASETS'],
    [latest, 'LATEST YEAR']
  ].map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join('');
}

function paperCard(paper) {
  const trackLabel = { humanoid: 'HUMANOID', 'world-model': 'WORLD MODEL', vla: 'VISION-LANGUAGE-ACTION', 'robot-use-agents': 'ROBOT-USE AGENT', rsi: 'ROBOT LEARNING', 'data-perception': 'DATA & PERCEPTION' }[paper.track];
  const release = codeRelease(paper);
  const links = [
    paper.paper ? `<a href="${paper.paper}" title="Paper" aria-label="Paper" target="_blank" rel="noopener">📄</a>` : '',
    release.url ? `<a href="${escapeHTML(release.url)}" title="${escapeHTML(release.label)}" target="_blank" rel="noopener"><img src="assets/icons/${release.icon}.svg" alt="${escapeHTML(release.label)}" width="28" height="24"></a>` : '',
    paper.project ? `<a href="${paper.project}" title="Project page" aria-label="Project page" target="_blank" rel="noopener">🌐</a>` : ''
  ].filter(Boolean).join('');
  return `<article class="paper-card" data-paper-id="${escapeHTML(paper.id)}" data-track="${paper.track}">
    <div class="paper-meta"><span class="track-pill ${paper.track}">${trackLabel}</span><span>${paper.year}${paper.venue !== String(paper.year) ? ` · ${escapeHTML(paper.venue)}` : ''}</span></div>
    <h3>${escapeHTML(paper.name)}</h3><p class="paper-title">${escapeHTML(paper.title)}</p>
    <p class="paper-summary"><span>FOCUS</span> ${escapeHTML(paper.focus || paper.summary)}</p>
    <div class="tag-list">${paperTopics(paper).map((tag) => `<span>${escapeHTML(tag)}</span>`).join('')}</div>
    <div class="paper-footer"><span class="source-status ${paper.openSource ? 'available' : ''}">${escapeHTML(release.label)}</span><div>${links}</div></div>
  </article>`;
}

function renderPapers() {
  const query = state.query.trim().toLowerCase();
  const filtered = state.papers.filter((paper) => {
    const trackMatch = state.track === 'all' || paper.track === state.track;
    const text = [paper.name, paper.title, paper.focus, paper.summary, paper.venue, ...paperTopics(paper), ...(paper.datasets || [])].join(' ').toLowerCase();
    return trackMatch && (!query || text.includes(query));
  });
  $('#paperGrid').innerHTML = filtered.map(paperCard).join('');
  $('#paperCount').textContent = `Showing ${filtered.length} of ${state.papers.length} papers`;
  $('#paperEmpty').hidden = filtered.length !== 0;
  window.dispatchEvent(new Event('papers-rendered'));
}

function datasetCard(item) {
  const links = [
    `<a href="${item.homepage}" title="Dataset page" aria-label="Dataset page" target="_blank" rel="noopener">📦</a>`,
    item.paper ? `<a href="${item.paper}" title="Paper" aria-label="Paper" target="_blank" rel="noopener">📄</a>` : '',
    item.code ? `<a href="${item.code}" title="Dataset download or code" aria-label="Dataset download or code" target="_blank" rel="noopener">💾</a>` : ''
  ].filter(Boolean).join('');
  return `<article class="benchmark-card dataset-card">
    <div class="benchmark-top"><span class="benchmark-track">${escapeHTML(item.task)}</span><span class="access ${item.access === 'Open' ? 'open' : ''}">${escapeHTML(item.access)}</span></div>
    <h3>${escapeHTML(item.name)}</h3><p class="dataset-paper-title">${item.paperTitle || ''}</p><p>${escapeHTML(item.description)}</p>
    <dl><div><dt>ROLE</dt><dd>Training / Research</dd></div><div><dt>SCALE</dt><dd>${escapeHTML(item.scale)}</dd></div><div><dt>REFERENCE</dt><dd>Primary source</dd></div></dl>
    <div class="benchmark-links">${links}</div>
  </article>`;
}

function renderDatasets() {
  $('#datasetGrid').innerHTML = datasetCategories.map((category) => {
    const items = state.datasets.filter((item) => item.category === category);
    if (!items.length) return '';
    return `
    <section class="dataset-group">
      <h4>${category} <span class="category-count">${items.length}</span></h4>
      <div class="benchmark-grid">${items.map(datasetCard).join('')}</div>
    </section>`;
  }).join('');
}

function benchmarkCard(item) {
  return `<article class="benchmark-card">
    <div class="benchmark-top"><span class="benchmark-track">${escapeHTML(item.track)}</span><span class="access ${item.access === 'Open' ? 'open' : ''}">${escapeHTML(item.access)}</span></div>
    <h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p>
    <dl><div><dt>SETTING</dt><dd>${escapeHTML(item.setting)}</dd></div><div><dt>PRIMARY METRIC</dt><dd>${escapeHTML(item.primaryMetric)}</dd></div><div><dt>SCALE</dt><dd>${escapeHTML(item.scale)}</dd></div></dl>
    <details><summary>Protocol and limitations</summary><p>${escapeHTML(item.limitations || "See the original evaluation protocol.")}</p>${(item.protocolSources || []).map((url, i) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">Source ${i+1} ↗</a>`).join(" · ")}</details>
    <div class="benchmark-links"><a href="${item.homepage}" target="_blank" rel="noopener">Homepage ↗</a>${item.paper ? `<a href="${item.paper}" target="_blank" rel="noopener">Paper ↗</a>` : ''}${item.code ? `<a href="${item.code}" target="_blank" rel="noopener">Code ↗</a>` : ''}</div>
  </article>`;
}

function renderBenchmarks() {
  $('#benchmarkGrid').innerHTML = benchmarkCategories.map((category) => {
    const items = state.benchmarks.filter((item) => item.category === category);
    if (!items.length) return '';
    return `<section class="benchmark-category">
      <h4>${category} <span class="category-count">${items.length}</span></h4>
      <div class="benchmark-grid">${items.map(benchmarkCard).join('')}</div>
    </section>`;
  }).join('');
  const select = $('#leaderboardBenchmark');
  select.innerHTML = state.benchmarks.map((item) => `<option value="${item.id}">${escapeHTML(item.name)}</option>`).join('');
  const firstWithResults = state.leaderboard[0]?.benchmarkId || state.benchmarks[0]?.id;
  if (firstWithResults) select.value = firstWithResults;
}

const detailUnits = { pairs: '', attempted: '', excluded: '', valid: '', estimatedSeconds: ' s' };

function renderLeaderboard() {
  const benchmarkId = $('#leaderboardBenchmark').value;
  const all = state.leaderboard.filter(entry => entry.benchmarkId === benchmarkId);
  const select = $('#leaderboardProtocol');
  const groups = [...new Set(all.map(entry => entry.protocolGroup))];
  const previous = select.value;
  select.innerHTML = groups.map(group => `<option value="${escapeHTML(group)}">${escapeHTML(group)}</option>`).join('');
  if (groups.includes(previous)) select.value = previous;
  else if (benchmarkId === 'robodojo' && groups.includes('sim · Policy')) select.value = 'sim · Policy';
  const entries = all.filter(entry => entry.protocolGroup === select.value);
  $('#metricHeading').textContent = entries[0]?.metric || 'METRIC';
  if (!entries.length) {
    $('#leaderboardBody').innerHTML = '<tr><td colspan="7" class="no-results">No reviewed results for this protocol.</td></tr>'; return;
  }
  const labels = {'official-snapshot':'Official snapshot', 'submitter-reported':'Submitter reported', 'primary-table-checked':'Primary table checked', 'community-unverified':'Community score unverified', 'source-conflict':'Source score conflict'};
  $('#leaderboardBody').innerHTML = entries.map(entry => {
    const paper = state.papers.find(p => p.id === entry.paperId);
    let detail = Object.entries(entry.details || {})
      .map(([key, value]) => `${key}: ${value}${detailUnits[key] ?? (Number.isFinite(value) ? '%' : '')}`)
      .join(' / ');
    if (entry.benchmarkId === 'robodojo') detail = `SR ${entry.successRate}%`;
    if (entry.benchmarkId === 'robotwin' && Number.isFinite(entry.details?.clean) && Number.isFinite(entry.details?.randomized)) {
      detail = `C2C ${entry.details.clean}% / C2R ${entry.details.randomized}%`;
    }
    return `<tr>
      <td><span class="rank">${entry.officialRank ?? '—'}</span></td>
      <td><strong>${escapeHTML(entry.method)}</strong><small>${escapeHTML(entry.date)}</small>${paper ? `<a href="#paper/${encodeURIComponent(paper.id)}">${entry.paperRelation === 'family_report' ? 'Family reference' : 'Paper analysis'} ↗</a>` : '<small>Exact-version paper unverified</small>'}</td>
      <td>${escapeHTML(entry.team)}</td><td>${escapeHTML(entry.split)}<details><summary>Evaluation conditions</summary><p>${escapeHTML(entry.protocol)}</p><p>${escapeHTML(entry.notes || '')}</p></details></td>
      <td><strong>${entry.score}</strong><small>${escapeHTML(detail)}</small></td>
      <td>${escapeHTML(labels[entry.status] || entry.status)}</td>
      <td><a href="${escapeHTML(entry.evidence)}" target="_blank" rel="noopener noreferrer">Original results ↗</a></td></tr>`;
  }).join('');
}

function bindEvents() {
  $('#trackFilters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-track]');
    if (!button) return;
    state.track = button.dataset.track;
    document.querySelectorAll('.filter').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderPapers();
  });
  $('#paperSearch').addEventListener('input', (event) => { state.query = event.target.value; renderPapers(); });
  $('#leaderboardBenchmark').addEventListener('change', renderLeaderboard);
  $('#leaderboardProtocol').addEventListener('change', renderLeaderboard);
  $('#themeToggle').addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    $('#themeToggle').setAttribute('aria-pressed', String(dark));
  });
}

async function init() {
  if (localStorage.getItem('theme') === 'dark') document.documentElement.classList.add('dark');
  $('#themeToggle').setAttribute('aria-pressed', String(document.documentElement.classList.contains('dark')));
  try {
    await loadData();
    $('#codeLegend').innerHTML = Object.values(codeReleaseLabels).filter(item => item.icon)
      .map(({ icon, label }) => `<li><img src="assets/icons/${icon}.svg" alt="" width="28" height="24"> ${label}</li>`)
      .join('');
    renderMetrics(); renderPapers(); renderDatasets(); renderBenchmarks(); renderLeaderboard(); bindEvents();
  } catch (error) {
    document.body.insertAdjacentHTML('afterbegin', `<div class="load-error">${error.message}. Start the local server with <code>npm run serve</code>.</div>`);
    console.error(error);
  }
}

init();
