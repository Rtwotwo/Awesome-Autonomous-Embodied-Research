"""Validate the catalog's identities, provenance, generated files and references."""
import json,re,sys
from pathlib import Path
from datetime import date
from urllib.parse import urlsplit,unquote
ROOT=Path(__file__).resolve().parents[1]
errors=[]
def check(ok,msg):
    if not ok: errors.append(msg)
def load(name): return json.loads((ROOT/'data'/name).read_text(encoding='utf-8'))
def url(value): return isinstance(value,str) and urlsplit(value).scheme=='https' and bool(urlsplit(value).hostname) and not any(c in value for c in ['"','<','>','\n'])
papers=load('papers.json'); ids=set(); links=set()
for p in papers:
    key=p['id']
    check(key not in ids,f'Duplicate ID: {key}'); ids.add(key)
    check(p['paper'] not in links,f'Duplicate paper URL: {key}'); links.add(p['paper'])
    check(p['track'] in {'humanoid','vla','world-model','rsi','data-perception'},f'Unknown track: {key}')
    check(bool(p['authors']) and all(isinstance(a,str) and a.strip() for a in p['authors']),f'Authors: {key}')
    check(p.get('evidenceLevel') in {'abstract','full-text'},f'Evidence level: {key}')
    check(bool(p.get('summary')) and len(p['summary'])>15,f'Summary: {key}')
    check(url(p['paper']) and url(p['metadataSource']),f'Primary source: {key}')
    try:
        check(date.fromisoformat(p['submitted'])<=date.fromisoformat(p['verifiedAt']),f'Future submission: {key}')
        check(p['year']==int(p['submitted'][:4]),f'Year mismatch: {key}')
    except ValueError: errors.append(f'Invalid date: {key}')
    check('\ufffd' not in p['title'],f'Title encoding: {key}')
    for field in ('code','project','githubRepo'):
        if p.get(field): check(url(p[field]),f'Bad URL: {key}/{field}')
    if p['openSource']: check(bool(p.get('code')) and p['codeStatus']=='released' and bool(p.get('codeEvidence')),f'Unverified released code: {key}')
for filename in ('datasets.json','benchmarks.json'):
    rows=load(filename)
    check(len({x['id'] for x in rows})==len(rows),f'Duplicate IDs in {filename}')
    for r in rows: check(url(r['homepage']) and url(r['paper']),f'Invalid resource source: {r["id"]}')
benchmarks={r['id'] for r in load('benchmarks.json')}
for row in load('leaderboard.json'):
    check(row.get('benchmarkId') in benchmarks,'Unknown leaderboard benchmark')
    check(all(row.get(f) is not None for f in ('protocol','split','embodiment','seeds','score','metric','evidence')),'Incomplete leaderboard evidence')
for item in load('news.json'):
    check(item['paperId'] in ids,'Orphan news entry')
    check(item['type'] in {'paper','technical-report','whitepaper'},'Nonresearch news entry')
readme=(ROOT/'README.md').read_text(encoding='utf-8')
check(f'<strong>{len(papers)}</strong> papers' in readme,'README count is stale; run npm run readme')
check(readme.count('<details')==readme.count('</details>'),'Unbalanced README folds')
for p in papers: check(p['paper'] in readme,f'Missing README paper {p["id"]}')
for filename in ('README.md','index.html'):
    text=(ROOT/filename).read_text(encoding='utf-8')
    references=re.findall(r'(?:href|src)="([^"#]+)"|\]\(([^\s)#]+)',text)
    for pair in references:
        target=next(x for x in pair if x)
        if not re.match(r'https?://|data:',target): check((ROOT/unquote(target.split('#')[0])).exists(),f'Missing local reference {filename}: {target}')
    check('wechat-group-' not in text,'Expired inherited WeChat invitation')
for p in ROOT.rglob('*'):
    if p.suffix in {'.json','.md','.html','.js','.mjs'} and '.git' not in p.parts:
        text=p.read_text(encoding='utf-8')
        check(not re.search(r'[A-Za-z]:\\(?:Users|DataAPPs)',text),f'Local path in public file: {p.relative_to(ROOT)}')
if errors:
    print('\n'.join(errors)); sys.exit(1)
print(f'Validated {len(papers)} papers, provenance, news, resource links and local references.')
