"""Incremental, auditable discovery. Candidates require editorial verification.

Only Python's standard library is needed. Network clients are injectable in tests.
"""
from __future__ import annotations
import argparse, hashlib, json, re, time, sys
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlencode, urljoin, urlsplit, urlunsplit
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
NS = {'a':'http://www.w3.org/2005/Atom','o':'http://a9.com/-/spec/opensearch/1.1/'}

def canonical(url):
    match=re.search(r'(?:arxiv\.org/(?:abs|pdf)/)(\d{4}\.\d{4,5})(?:v\d+)?',url)
    if match: return 'https://arxiv.org/abs/'+match[1]
    p=urlsplit(url)
    if p.scheme not in ('http','https') or not p.hostname: raise ValueError('Expected public HTTP(S) URL')
    return urlunsplit(('https',p.netloc.lower(),p.path.rstrip('/'),p.query,''))

def identity(url):
    url=canonical(url)
    if '/abs/' in url and urlsplit(url).hostname=='arxiv.org': return url.rsplit('/',1)[1].replace('.','-')
    return 'lead-'+hashlib.sha256(url.encode()).hexdigest()[:16]

def load(path,default):
    return json.loads(path.read_text(encoding='utf-8')) if path.exists() else default

def write(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    tmp=path.with_suffix(path.suffix+'.tmp')
    tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    tmp.replace(path)

def get(url):
    # Configuration is maintainer-controlled. Discovery never fetches article links automatically.
    if urlsplit(url).scheme!='https': raise ValueError('HTTPS source required')
    for attempt in range(3):
        try:
            request=Request(url,headers={'User-Agent':'EmbodiedResearchHub/0.1 (public research discovery)'})
            with urlopen(request,timeout=25) as response:
                data=response.read(5_000_001)
                if len(data)>5_000_000: raise ValueError('Source exceeds 5 MB limit')
                return data
        except Exception:
            if attempt==2: raise
            time.sleep(2**attempt)

def parse_atom(raw):
    root=ET.fromstring(raw)
    entries=[]
    for e in root.findall('a:entry',NS):
        raw_id=e.findtext('a:id','',NS)
        if not re.search(r'arxiv\.org/abs/\d{4}\.\d{4,5}',raw_id): continue
        url=canonical(raw_id)
        entries.append({'id':identity(url),'title':' '.join(e.findtext('a:title','',NS).split()),'url':url,'authors':[a.findtext('a:name','',NS) for a in e.findall('a:author',NS)],'published':e.findtext('a:published','',NS)[:10],'updated':e.findtext('a:updated','',NS)[:10],'abstract':' '.join(e.findtext('a:summary','',NS).split()),'status':'pending-primary-review'})
    total=root.findtext('o:totalResults',None,NS)
    return entries,int(total) if total is not None else None

def relevant(text):
    return bool(re.search(r'robot|embodi|manipulat|humanoid|locomotion|vision.language.action|world.action|\u5177\u8eab|\u673a\u5668\u4eba|\u673a\u68b0\u81c2|\u7075\u5de7|\u4e16\u754c\u6a21\u578b|VLA|WAM',text,re.I))

class Links(HTMLParser):
    def __init__(self,base):
        super().__init__(); self.base=base; self.links=[]; self.href=None; self.label=[]
    def handle_starttag(self,tag,attrs):
        if tag=='a': self.href=dict(attrs).get('href'); self.label=[]
    def handle_data(self,text):
        if self.href: self.label.append(text)
    def handle_endtag(self,tag):
        if tag=='a' and self.href:
            title=' '.join(' '.join(self.label).split())
            url=urljoin(self.base,self.href)
            if relevant(title) and len(title)>12 and urlsplit(url).scheme in ('http','https'):
                self.links.append({'id':identity(url),'title':title,'url':canonical(url),'published':None,'status':'media-lead-unverified'})
            self.href=None

def collect_source(source,since,today,fetch=get,pause=time.sleep):
    found={}; audit={'source':source['name'],'windowStart':since,'windowEnd':today,'pages':[],'status':'partial','errors':[]}
    for page in range(source.get('maxPages',3)):
        if source['kind']=='arxiv':
            size=source.get('pageSize',100)
            query=source['query']+' AND submittedDate:['+since.replace('-','')+'0000 TO '+today.replace('-','')+'2359]'
            url='https://export.arxiv.org/api/query?'+urlencode({'search_query':query,'start':page*size,'max_results':size,'sortBy':'submittedDate','sortOrder':'descending'})
        else:
            url=source['url'].replace('{page}',str(page+1))
        try:
            raw=fetch(url)
            if source['kind']=='arxiv':
                rows,total=parse_atom(raw)
                # A feed without count metadata is not proof of a complete date window.
                complete=total is not None and ((page*size+len(rows))>=total)
            else:
                parser=Links(url); parser.feed(raw.decode('utf-8',errors='replace')); rows=parser.links
                total=None; complete=False
                if not rows: raise ValueError('No relevant article links; archive may be blocked, moved or require login')
            audit['pages'].append({'url':url,'records':len(rows),'sha256':hashlib.sha256(raw).hexdigest()})
            for row in rows:
                if row.get('published') and not since<=row['published']<=today: continue
                if relevant(row['title']+' '+row.get('abstract','')): found[row['id']]=row
            if complete:
                audit['status']='complete'; break
            if source['kind']!='arxiv' and '{page}' not in source['url']: break
            if page+1<source.get('maxPages',3): pause(3.2)
        except Exception as error:
            audit['errors'].append(type(error).__name__+': '+str(error)); audit['status']='failed' if not audit['pages'] else 'partial'; break
    audit['candidates']=len(found)
    if audit['status']!='complete': audit['retryFrom']=since
    return list(found.values()),audit

def next_state(previous,audit,today):
    state=dict(previous)
    state['lastAttempt']=today
    state['status']=audit['status']
    if audit['status']=='complete': state.update(lastSuccess=today,retryFrom=None)
    else: state['retryFrom']=previous.get('retryFrom') or audit['windowStart']
    return state

def run(root=ROOT,fetch=get,pause=time.sleep,today=None,only=None):
    today=today or datetime.now(timezone(timedelta(hours=8))).date().isoformat()
    settings=load(root/'config/sources.json',{})
    state=load(root/'data/discovery-state.json',{})
    old=load(root/'data/candidates.json',[])
    candidates={r['id']:r for r in old}
    catalog=load(root/'data/papers.json',[])
    papers={r['id'] for r in catalog}
    papers.update(r['arxivId'].replace('.','-') for r in catalog if r.get('arxivId'))
    audits=[]; added=0; duplicates=0
    for source in settings['sources']:
        if only and source['id']!=only: continue
        previous=state.get(source['id'],{})
        since=previous.get('retryFrom') or (datetime.fromisoformat(previous.get('lastSuccess') or today)-timedelta(days=7 if previous.get('lastSuccess') else settings.get('initialDays',14))).date().isoformat()
        rows,audit=collect_source(source,since,today,fetch,pause)
        audit['id']=source['id']; audits.append(audit)
        for row in rows:
            if row['id'] in papers: duplicates+=1; continue
            if row['id'] not in candidates:
                row.update(discoveredAt=today,discoveredVia=[source['name']]); candidates[row['id']]=row; added+=1
            else:
                existing=candidates[row['id']]
                existing['discoveredVia']=sorted(set(existing.get('discoveredVia',[])+[source['name']]))
                if row.get('updated','')>existing.get('updated',''): existing.update({k:v for k,v in row.items() if k not in ('status',)})
                duplicates+=1
        state[source['id']]=next_state(previous,audit,today)
    audit={'date':today,'coverageComplete':bool(audits) and all(a['status']=='complete' for a in audits),'newCandidates':added,'duplicateCandidates':duplicates,'sources':audits,'note':'Candidates only. Public media archives cannot establish complete WeChat coverage.'}
    write(root/'data/candidates.json',sorted(candidates.values(),key=lambda x:x['id']))
    write(root/'data/discovery-state.json',state)
    # Keep every run, including failure evidence on repeated same-day runs.
    log=root/'data/discovery-runs'/today
    run_id=datetime.now(timezone.utc).strftime('%H%M%S%f')
    write(log/(run_id+'.json'),audit)
    print(json.dumps({'date':today,'newCandidates':added,'coverageComplete':audit['coverageComplete'],'sources':[{k:a[k] for k in ('source','status','candidates')} for a in audits]},ensure_ascii=False,indent=2))
    return 0 if any(a['pages'] for a in audits) else 2

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source',help='Run one source ID from config/sources.json')
    args=parser.parse_args()
    lock=ROOT/'.collect.lock'
    try:
        with lock.open('x') as f: f.write(datetime.now(timezone.utc).isoformat())
    except FileExistsError:
        sys.exit('Another collector is active. If a process crashed, confirm it ended before removing .collect.lock.')
    try: sys.exit(run(only=args.source))
    finally: lock.unlink(missing_ok=True)
