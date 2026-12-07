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
def date_floor(value):
    if len(value)==4: value+='-01-01'
    elif len(value)==7: value+='-01'
    return date.fromisoformat(value)

def url(value): return isinstance(value,str) and urlsplit(value).scheme=='https' and bool(urlsplit(value).hostname) and not any(c in value for c in ['"','<','>','\n'])
papers=load('papers.json'); ids=set(); links=set()
for p in papers:
    key=p['id']
    check(key not in ids,f'Duplicate ID: {key}'); ids.add(key)
    check(p['paper'] not in links,f'Duplicate paper URL: {key}'); links.add(p['paper'])
    check(p['track'] in {'humanoid','vla','world-model','robot-use-agents','rsi','data-perception'},f'Unknown track: {key}')
    check(bool(p['authors']) and all(isinstance(a,str) and a.strip() for a in p['authors']),f'Authors: {key}')
    check(p.get('evidenceLevel') in {'abstract','full-text'},f'Evidence level: {key}')
    check(bool(p.get('summary')) and len(p['summary'])>15,f'Summary: {key}')
    check(url(p['paper']) and url(p['metadataSource']),f'Primary source: {key}')
    try:
        check(date_floor(p['submitted'])<=date.fromisoformat(p['verifiedAt']),f'Future submission: {key}')
        check(p['year']==int(p['submitted'][:4]),f'Year mismatch: {key}')
    except ValueError: errors.append(f'Invalid date: {key}')
    check('\ufffd' not in p['title'],f'Title encoding: {key}')
    focus=p.get('focus','')
    check(isinstance(focus,str) and len(focus.strip())>15 and not re.search(r'(?<![\w-])(?:VLAs?|VLMs?|WAMs?|SFT|RL|RSI)(?![\w-])',focus),f'Write a specific focus with expanded research terms: {key}')
    review=p.get('datasetReview',{})
    status=review.get('status')
    entries=review.get('entries',[])
    check(status in {'documented','partial','not-applicable','unverified'} and url(review.get('source')) and bool(review.get('reviewedAt')),f'Missing dataset review: {key}')
    check(bool(entries) if status=='documented' else bool(review.get('notes','').strip()),f'Explain dataset evidence coverage: {key}')
    dataset_keys=set()
    for entry in entries:
        name,role=entry.get('name',''),entry.get('role')
        check(bool(name.strip()) and role in {'training','evaluation','dataset-introduced','simulator','data-collection','analysis-input'},f'Incomplete dataset use: {key}')
        check(url(entry.get('source')) and bool(entry.get('location','').strip()),f'Dataset use requires a primary source and locator: {key}/{name}')
        check((name,role) not in dataset_keys,f'Duplicate dataset role: {key}/{name}/{role}')
        dataset_keys.add((name,role))
    names=p.get('datasets')
    check(isinstance(names,list) and all(isinstance(name,str) and bool(name.strip()) for name in names),f'Dataset names must be a list: {key}')
    if isinstance(names,list) and all(isinstance(name,str) for name in names):
        check(len(names)==len({name.casefold() for name in names}),f'Duplicate dataset names: {key}')
        check(all(name.strip().casefold() not in {'unknown','unverified','not applicable','not reported','not disclosed','n/a','-','—'} for name in names),f'Leave unknown dataset names blank: {key}')
    for field in ('code','project','githubRepo'):
        if p.get(field): check(url(p[field]),f'Bad URL: {key}/{field}')
    status=p.get('codeStatus')
    code_evidence=p.get('codeEvidence',[])
    evidence_roles={entry.get('role') for entry in code_evidence}
    check(status in {'released','pending','project-only','unverified'} and bool(p.get('codeReviewedAt')),f'Missing code release review: {key}')
    check(bool(p.get('openSource'))==(status=='released'),f'Code availability disagrees with release status: {key}')
    check(all(url(entry.get('url')) and entry.get('role') for entry in code_evidence),f'Invalid code evidence: {key}')
    if status=='released':
        check(url(p.get('code')) and p.get('codeScope') in {'core','partial'} and {'author-link','implementation-files'}<=evidence_roles,
              f'Release missing author link or implementation files: {key}')
    else:
        check(not p.get('code') and not p.get('codeScope'),f'Unverified implementation link: {key}')
    if status=='pending':
        check('release-status' in evidence_roles,f'Pending code needs an explicit release statement: {key}')
    if status=='project-only':
        check('author-link' in evidence_roles,f'Project repository needs verified ownership: {key}')
audit=load('code-audit.json')
audited={entry['paperId']:entry for entry in audit['entries']}
check(set(audited)==ids and len(audited)==len(audit['entries']),'Code audit must cover each catalog paper once')
for paper in papers:
    entry=audited.get(paper['id'],{})
    status='partial' if paper.get('codeScope')=='partial' else paper.get('codeStatus')
    check(entry.get('status')==status and entry.get('implementation')==paper.get('code'),f'Code audit differs from catalog: {paper["id"]}')
for filename in ('datasets.json','benchmarks.json'):
    rows=load(filename)
    check(len({x['id'] for x in rows})==len(rows),f'Duplicate IDs in {filename}')
    for r in rows: check(url(r['homepage']) and url(r['paper']),f'Invalid resource source: {r["id"]}')
for b in load('benchmarks.json'):
    check(b.get('resourceType') in {'benchmark','challenge','benchmark-platform'}, 'Missing benchmark resource type')
    check(bool(b.get('limitations')) and bool(b.get('protocolSources')) and all(url(u) for u in b.get('protocolSources',[])), 'Missing benchmark protocol evidence')
    check(b.get('scale') not in {'Protocol-specific',''}, 'Benchmark scale needs a sourced description')
benchmarks={r['id'] for r in load('benchmarks.json')}
for row in load('leaderboard.json'):
    check(row.get('benchmarkId') in benchmarks,'Unknown leaderboard benchmark')
    check(all(row.get(f) is not None for f in ('protocol','protocolGroup','split','embodiment','score','metric','evidence')),'Incomplete leaderboard evidence')
    check(url(row['evidence']), 'Invalid leaderboard evidence URL')
    check(row.get('seeds') is not None or bool(row.get('seedsNote')), 'Unknown seeds need an explicit note')
    check(row.get('paperId') is None or row['paperId'] in ids, 'Orphan leaderboard paper')
    check(isinstance(row['score'],(int,float)) and 0<=row['score']<=100, 'Invalid leaderboard score')
for item in load('news.json'):
    check(item['paperId'] in ids,'Orphan news entry')
    check(item['type'] in {'paper','technical-report','whitepaper'},'Nonresearch news entry')
industry=load('industry-news.json')
check(bool(industry['entries']), 'Company News must not be empty')
news_ids=set()
for e in industry['entries']:
    check(e['paperId'] in ids, 'Orphan company News')
    check(e['paperId'] not in news_ids, 'Duplicate company News'); news_ids.add(e['paperId'])
    check(industry['coverageStart'][:7]<=e['date']<=industry['coverageEnd'], 'Company News outside date window')
    check(e['publicationType']=='company-technical-report', 'News requires complete company technical reports')
    evidence=e.get('reportEvidence',{})
    check(evidence.get('kind') in {'model-report','system-report','platform-report','safety-report'}, 'Missing report type')
    check(url(evidence.get('documentUrl')) and url(evidence.get('officialUrl')), 'Missing report body or official release source')
    check(len(evidence.get('sections',[]))>=3 and bool(evidence.get('scope')), 'Incomplete report-body evidence')
    check(bool(e.get('companyEvidence')) and bool(e.get('companies')) and all(url(u) for u in e.get('sources',[])), 'Company provenance missing')
check(news_ids=={e['paperId'] for e in load('news.json')}, 'Homepage and README News diverge')
for m in load('model-registry.json'):
    check(m.get('paperId') is None or m['paperId'] in ids, 'Orphan model mapping')
    check(not m.get('paper') or url(m['paper']), 'Invalid model paper URL')
for p in papers:
    if p.get('analysis'):check(bool(p['analysis']['approach']) and bool(p['analysis']['limits']) and all(url(u) for u in p['analysis']['sources']), 'Incomplete model note')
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
    if p.suffix in {'.json','.md','.html','.js','.mjs'} and not any(part in {'.git','.local','.cache','node_modules','__pycache__'} for part in p.parts):
        text=p.read_text(encoding='utf-8')
        check(not re.search(r'[A-Za-z]:\\(?:Users|DataAPPs)',text),f'Local path in public file: {p.relative_to(ROOT)}')
        relative=p.relative_to(ROOT).as_posix()
        curated_data={'papers.json','datasets.json','benchmarks.json','industry-news.json','news.json','paper-updates.json','leaderboard.json','model-registry.json','news-scope-audit.json','benchmark-audit.json','libero-table-audit.json','code-audit.json'}
        if p.suffix!='.json' or p.name in curated_data:
            publication_text=json.dumps(json.loads(text),ensure_ascii=False) if p.suffix=='.json' else text
            check(not re.search(r'[\u3400-\u9fff]',publication_text),f'English-only publication policy: {relative}')

if errors:
    print('\n'.join(errors)); sys.exit(1)
print(f'Validated {len(papers)} papers, provenance, news, resource links and local references.')
