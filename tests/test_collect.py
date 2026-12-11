import importlib.util,tempfile,json,unittest
from pathlib import Path
spec=importlib.util.spec_from_file_location('collector',Path(__file__).resolve().parents[1]/'scripts/collect.py')
c=importlib.util.module_from_spec(spec); spec.loader.exec_module(c)
ATOM=b'''<feed xmlns="http://www.w3.org/2005/Atom" xmlns:opensearch="http://a9.com/-/spec/opensearch/1.1/"><opensearch:totalResults>1</opensearch:totalResults><entry><id>http://arxiv.org/abs/2612.00001v2</id><title>Robot manipulation model</title><summary>A robot policy.</summary><published>2026-12-01T00:00:00Z</published><updated>2026-12-06T00:00:00Z</updated><author><name>A Researcher</name></author></entry></feed>'''
class CollectorTests(unittest.TestCase):
    def test_versions_share_identity(self):
        self.assertEqual(c.identity('http://arxiv.org/pdf/2612.00001v3.pdf'),c.identity('https://arxiv.org/abs/2612.00001'))
    def test_atom_preserves_first_and_revision_dates(self):
        rows,total=c.parse_atom(ATOM)
        self.assertEqual(total,1); self.assertEqual(rows[0]['published'],'2026-12-01'); self.assertEqual(rows[0]['updated'],'2026-12-06')
    def test_failure_keeps_retry_window(self):
        old={'lastSuccess':'2026-11-01','retryFrom':'2026-10-25'}
        new=c.next_state(old,{'status':'failed','windowStart':'2026-11-23'},'2026-12-07')
        self.assertEqual(new['lastSuccess'],old['lastSuccess']); self.assertEqual(new['retryFrom'],'2026-10-25')
    def test_page_limit_is_not_completion(self):
        raw=ATOM.replace(b'>1</opensearch',b'>200</opensearch')
        _,audit=c.collect_source({'name':'test','kind':'arxiv','query':'cat:cs.RO','maxPages':1},'2026-11-23','2026-12-07',lambda _:raw,lambda _:None)
        self.assertEqual(audit['status'],'partial'); self.assertIn('retryFrom',audit)
    def test_media_is_never_verified(self):
        rows,audit=c.collect_source({'name':'media','kind':'html','url':'https://example.org/{page}','maxPages':1},'2026-11-23','2026-12-07',lambda _:b'<a href="/paper">New robot manipulation paper released</a>',lambda _:None)
        self.assertEqual(rows[0]['status'],'media-lead-unverified'); self.assertEqual(audit['status'],'partial')
    def test_error_feed_not_success(self):
        _,audit=c.collect_source({'name':'test','kind':'arxiv','query':'cat:cs.RO','maxPages':1},'2026-11-23','2026-12-07',lambda _:b'<feed/>',lambda _:None)
        self.assertNotEqual(audit['status'],'complete')
    def test_repeat_runs_deduplicate_and_preserve_catalog(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            c.write(root/'config/sources.json',{'sources':[{'id':'test','name':'Test','kind':'arxiv','query':'cat:cs.RO','maxPages':1}]})
            c.write(root/'data/papers.json',[])
            c.run(root,lambda _:ATOM,lambda _:None,'2026-12-07')
            c.run(root,lambda _:ATOM,lambda _:None,'2026-12-07')
            self.assertEqual(len(c.load(root/'data/candidates.json',[])),1)
            self.assertEqual(c.load(root/'data/papers.json',None),[])
            self.assertEqual(c.load(root/'data/discovery-state.json',{})['test']['lastSuccess'],'2026-12-07')
    def test_arxiv_alias_preserves_company_report_identity(self):
        with tempfile.TemporaryDirectory() as directory:
            root=Path(directory)
            c.write(root/'config/sources.json',{'sources':[{'id':'test','name':'Test','kind':'arxiv','query':'cat:cs.RO','maxPages':1}]})
            report={'id':'company-report-2026','arxivId':'2612.00001'}
            c.write(root/'data/papers.json',[report])
            c.run(root,lambda _:ATOM,lambda _:None,'2026-12-07')
            self.assertEqual(c.load(root/'data/candidates.json',None),[])
            self.assertEqual(c.load(root/'data/papers.json',None),[report])

    def test_nonrobotics_topic_is_filtered(self):
        self.assertFalse(c.relevant('Gravitational wave inference'))
        self.assertTrue(c.relevant('Humanoid locomotion'))
if __name__=='__main__': unittest.main()
