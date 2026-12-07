import importlib.util,json,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('boards',ROOT/'scripts/refresh_leaderboards.py');boards=importlib.util.module_from_spec(spec);spec.loader.exec_module(boards)
def load(name):return json.loads((ROOT/'data'/name).read_text(encoding='utf8'))
class ResearchDataTests(unittest.TestCase):
    def test_official_snapshot_schema(self):
        for name in ['robodojo','robotwin']:
            data=load(f'leaderboard-sources/{name}.json')['data']
            self.assertGreater(boards.validate_snapshot(name,data),0)
    def test_empty_or_corrupt_scores_are_rejected(self):
        with self.assertRaises(ValueError):boards.validate_snapshot('robotwin',{'board':{'updated':'2026-12-07'},'entries':[]})
        bad={'board':{'updated':'2026-12-07'},'entries':[{'id':'x','name':'x','easy_mean':float('nan'),'hard_mean':12}]}
        with self.assertRaises(ValueError):boards.validate_snapshot('robotwin',bad)
    def test_news_is_not_generic_paper_history(self):
        papers={p['id']:p for p in load('papers.json')};industry=load('industry-news.json');news=load('news.json')
        self.assertTrue(news)
        self.assertEqual({x['paperId'] for x in news},{x['paperId'] for x in industry['entries']})
        for e in industry['entries']:
            self.assertIn(e['paperId'],papers);self.assertTrue(e['companies']);self.assertTrue(e['sources']);self.assertTrue(e['companyEvidence'])
            self.assertGreaterEqual(e['date'],'2026-01');self.assertLessEqual(e['date'],industry['coverageEnd'])
    def test_protocol_boundaries_and_unknown_seeds(self):
        rows=load('leaderboard.json')
        for r in rows:
            self.assertTrue(r['protocolGroup']);self.assertTrue(r['protocol']);self.assertTrue(r['evidence'])
            if r['seeds'] is None:self.assertTrue(r['seedsNote'])
            if r['benchmarkId']=='libero':self.assertIsNone(r['officialRank'])
        special=next(r for r in rows if r['method']=='HumanWAM-Goal');self.assertIn('external goal',special['protocolGroup'])
        for r in rows:
            if r['benchmarkId']=='robodojo' and 'Agent' in r['protocolGroup']:self.assertIsNone(r['officialRank'])
    def test_awomo_does_not_use_patchwam_arxiv(self):
        for m in load('model-registry.json'):
            if m['model']=='Awomo-0.5':self.assertNotEqual(m['paperId'],'2609-25961');self.assertIn('awomo-0.5-report.pdf',m['paper'])
    def test_source_averages_are_not_silently_rewritten(self):
        rows=load('leaderboard.json')
        cot=next(r for r in rows if r['id']=='libero:cot-vla')
        self.assertEqual(cot['status'],'source-conflict');self.assertEqual(cot['score'],81.13)
if __name__=='__main__':unittest.main()
