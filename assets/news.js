const host = document.querySelector('#newsList');
const company = document.querySelector('#newsCompany');
const month = document.querySelector('#newsMonth');
const more = document.querySelector('#newsMore');
const types = {paper:'论文', 'technical-report':'技术报告', whitepaper:'白皮书'};
let entries = [], limit = 12;
function render() {
  const filtered = entries.filter(x => (!company.value || x.company === company.value) && (!month.value || x.published.startsWith(month.value)));
  host.replaceChildren();
  for (const item of filtered.slice(0, limit)) {
    const card = document.createElement('article'); card.className = 'news-card';
    const meta = document.createElement('p');
    meta.textContent = `${item.published} · ${item.company} · ${types[item.type]}${item.dateType === 'official-report-release' ? ' · 报告发布' : ''}`;
    const title = document.createElement('h3');
    const link = document.createElement('a'); link.href = '#paper/' + encodeURIComponent(item.paperId); link.textContent = item.title; title.append(link);
    const summary = document.createElement('p'); summary.textContent = item.summary;
    const source = document.createElement('a');
    const url = new URL(item.url); if (url.protocol !== 'https:') throw new Error('Invalid source URL');
    source.href = url.href; source.textContent = '论文 / 正式报告 ↗'; source.target = '_blank'; source.rel = 'noopener noreferrer';
    card.append(meta, title, summary, source); host.append(card);
  }
  document.querySelector('#newsCount').textContent = `${filtered.length} 条已核验研究 · 显示 ${Math.min(limit, filtered.length)} 条`;
  more.hidden = filtered.length <= limit;
  if (!filtered.length) host.textContent = '此筛选条件下暂无已核验记录。';
}
try {
  const response = await fetch('data/news.json'); if (!response.ok) throw new Error('News unavailable');
  entries = (await response.json()).sort((a,b) => b.published.localeCompare(a.published));
  for (const [select, values] of [[company, [...new Set(entries.map(x=>x.company))].sort()], [month, [...new Set(entries.map(x=>x.published.slice(0,7)))].sort().reverse()]]) {
    for (const value of values) { const option = document.createElement('option'); option.value = value; option.textContent = value; select.append(option); }
    select.addEventListener('change', () => {limit=12; render();});
  }
  more.addEventListener('click', () => {limit+=12; render();}); render();
} catch (error) { host.textContent = 'News 暂时无法加载，请查看完整时间线。'; console.error(error); }
