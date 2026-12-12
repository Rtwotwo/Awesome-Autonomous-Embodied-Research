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
    def test_news_requires_complete_report_evidence(self):
        industry=load('industry-news.json');audit=load('news-scope-audit.json');papers={p['id'] for p in load('papers.json')}
        self.assertEqual(audit['includedCount'],len(industry['entries']))
        self.assertEqual(audit['previousEntryCount'],audit['includedCount']+audit['catalogOnlyCount'])
        for e in industry['entries']:
            self.assertEqual(e['publicationType'],'company-technical-report')
            evidence=e['reportEvidence']
            self.assertIn(evidence['kind'],{'model-report','system-report','platform-report','safety-report'})
            self.assertTrue(evidence['documentUrl'].startswith('https://'))
            self.assertNotIn('arxiv.org',evidence['officialUrl'])
            self.assertGreaterEqual(len(evidence['sections']),3)
        for e in audit['entries']:
            if e['decision']=='catalog-only':self.assertIn(e['paperId'],papers)
    def test_benchmark_resources_keep_protocol_boundaries(self):
        for b in load('benchmarks.json'):
            self.assertTrue(b['protocolSources']);self.assertTrue(b['limitations'])
            self.assertNotEqual(b['scale'],'Protocol-specific')
        categories={b['category'] for b in load('benchmarks.json')}
        self.assertTrue({'Humanoid and Whole-Body Control','Real-World Evaluation','Embodied Navigation'}.issubset(categories))
    def test_generated_benchmark_context_respects_split_availability(self):
        rows = load('leaderboard.json')
        papers = {p['id']: p for p in load('papers.json')}
        for row in rows:
            if not row.get('paperId'):
                continue
            evidence = papers[row['paperId']]['benchmarkEvidence']
            match = [e for e in evidence if e['model'] == row['method'] and e['source'] == row['evidence']
                     and row['protocolGroup'] in e['context']]
            self.assertTrue(match, row['id'])
            for entry in match:
                context = entry['context']
                self.assertNotIn('undefined%', context)
                self.assertNotIn('null%', context)
                if row['benchmarkId'] == 'robotwin' and not {'clean', 'randomized'} <= row['details'].keys():
                    self.assertNotRegex(context, r'C2C [\d.]+%, C2R [\d.]+%')
                if ':primary:' in row['id']:
                    self.assertIn('paper date', context)

    def test_leaderboard_includes_all_scored_resources(self):
        board = (ROOT / 'benchmark' / 'leaderboard.md').read_text(encoding='utf8')
        lines = board.splitlines()
        for row in load('leaderboard.json'):
            prefix = '| ' + row['method'].replace('|', r'\|') + ' | ['
            self.assertTrue(any(line.startswith(prefix) and '](' + row['evidence'] + ')' in line
                                for line in lines), row['id'])

    def test_primary_correction_retains_community_values(self):
        bpp=next(r for r in load('leaderboard.json') if r['id']=='libero:behavior-prompting-policy')
        self.assertEqual(bpp['details']['spatial'],97.4)
        self.assertEqual(bpp['communityReported']['details']['spatial'],98.93)
        self.assertEqual(bpp['status'],'primary-table-checked')
        self.assertIn('2606.30457',bpp['primaryObservation']['source'])
    def test_hexashell_versions_share_canonical_identity(self):
        models={m['model']:m for m in load('model-registry.json') if m['benchmarkId']=='robodojo'}
        self.assertEqual(models['HexaShell']['paperId'],models['HexaShell-Preview']['paperId'])
        self.assertTrue(models['HexaShell']['paper'].endswith('v3'))
        self.assertTrue(models['HexaShell-Preview']['paper'].endswith('v2'))
if __name__=='__main__':unittest.main()
