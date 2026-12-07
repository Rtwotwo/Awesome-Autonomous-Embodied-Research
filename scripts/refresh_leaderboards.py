"""Fetch official board candidates atomically. Review before publishing changed scores."""
from __future__ import annotations
import argparse,json,os,tempfile,urllib.request
from datetime import datetime,timezone
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
SOURCES={'robodojo':'https://robodojo-benchmark.com/data/leaderboard.generated.json','robotwin':'https://robotwin-platform.github.io/data/robotwin_leaderboard.json'}
def validate_snapshot(name,data):
    rows=data.get('sim',[])+data.get('realworld',[]) if name=='robodojo' else data.get('entries',[])
    if not rows:raise ValueError('Empty official board')
    if name=='robodojo':
        if not data.get('updatedAt') or not data.get('sim') or not data.get('realworld'):raise ValueError('Missing official board domains or date')
    elif not data.get('board',{}).get('updated'):raise ValueError('Missing official board date')
    for row in rows:
        if not row.get('model' if name=='robodojo' else 'name'):raise ValueError('Missing model identity')
        fields=('score','successRate') if name=='robodojo' else ('easy_mean','hard_mean')
        for key in fields:
            value=row.get(key)
            if isinstance(value,bool) or not isinstance(value,(int,float)) or not 0<=value<=100:raise ValueError(f'Invalid metric: {key}')
    if name=='robotwin' and len({r['id'] for r in rows})!=len(rows):raise ValueError('Duplicate result ID')
    return len(rows)
def atomic_json(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    fd,tmp=tempfile.mkstemp(prefix=path.name+'.',suffix='.tmp',dir=path.parent)
    try:
        with os.fdopen(fd,'w',encoding='utf8') as f:json.dump(data,f,ensure_ascii=False,indent=2);f.write('\n')
        os.replace(tmp,path)
    finally:
        if os.path.exists(tmp):os.unlink(tmp)
def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--output',type=Path,default=ROOT/'.local/leaderboard-candidates');args=parser.parse_args()
    failures=[];stamp=datetime.now(timezone.utc).isoformat()
    for name,url in SOURCES.items():
        try:
            req=urllib.request.Request(url,headers={'User-Agent':'EmbodiedResearchCatalog/1.0 (+source-audit)'})
            with urllib.request.urlopen(req,timeout=40) as response:data=json.load(response)
            count=validate_snapshot(name,data)
            atomic_json(args.output/(name+'.json'),dict(source=url,retrievedAt=stamp,reviewStatus='candidate',data=data))
            print(f'{name}: {count} candidate rows; existing published snapshot unchanged')
        except Exception as exc:
            failures.append(dict(source=name,error=str(exc)));print(f'{name}: FAILED: {exc}')
    atomic_json(args.output/'last-run.json',dict(attemptedAt=stamp,failures=failures,needsHumanOrAgentReview=True))
    return 1 if failures else 0
if __name__=='__main__':raise SystemExit(main())
