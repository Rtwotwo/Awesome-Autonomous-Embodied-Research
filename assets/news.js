const host = document.querySelector('#newsList');
const company = document.querySelector('#newsCompany');
const month = document.querySelector('#newsMonth');
const more = document.querySelector('#newsMore');
const reportKinds = {'model-report':'Model report','system-report':'System report','platform-report':'Platform report','safety-report':'Safety report'};
const types = {paper:'Paper', 'technical-report':'Technical report', whitepaper:'White paper'};
let entries = [], limit = 12;
function render() {
  const filtered = entries.filter(x => (!company.value || x.company === company.value) && (!month.value || x.published.startsWith(month.value)));
  host.replaceChildren();
  for (const item of filtered.slice(0, limit)) {
    const card = document.createElement('article'); card.className = 'news-card';
    const meta = document.createElement('p');
    meta.textContent = `${item.published} · ${item.company} · ${reportKinds[item.reportKind] || types[item.type]}${item.dateType === 'official-report-release' ? ' · Report release' : ''}`;
    const title = document.createElement('h3');
    const link = document.createElement('a'); link.href = '#paper/' + encodeURIComponent(item.paperId); link.textContent = item.title; title.append(link);
    const summary = document.createElement('p'); summary.textContent = item.summary;
    const source = document.createElement('a');
    const url = new URL(item.url); if (url.protocol !== 'https:') throw new Error('Invalid source URL');
    source.href = url.href; source.textContent = 'Read technical report ↗'; source.target = '_blank'; source.rel = 'noopener noreferrer';
    card.append(meta, title, summary, source); host.append(card);
  }
  document.querySelector('#newsCount').textContent = `${filtered.length} verified reports · Showing ${Math.min(limit, filtered.length)}`;
  more.hidden = filtered.length <= limit;
  if (!filtered.length) host.textContent = 'No verified records match these filters.';
}
try {
  const response = await fetch('data/news.json'); if (!response.ok) throw new Error('News unavailable');
  entries = (await response.json()).sort((a,b) => b.published.localeCompare(a.published));
  for (const [select, values] of [[company, [...new Set(entries.map(x=>x.company))].sort()], [month, [...new Set(entries.map(x=>x.published.slice(0,7)))].sort().reverse()]]) {
    for (const value of values) { const option = document.createElement('option'); option.value = value; option.textContent = value; select.append(option); }
    select.addEventListener('change', () => {limit=12; render();});
  }
  more.addEventListener('click', () => {limit+=12; render();}); render();
} catch (error) { host.textContent = 'News could not be loaded. Please see the full timeline.'; console.error(error); }
