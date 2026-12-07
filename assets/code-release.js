export const codeReleaseLabels = {
  released: { icon: 'github', label: 'Code released' },
  partial: { icon: 'github-partial', label: 'Partial code release' },
  pending: { icon: 'github-pending', label: 'Code pending' },
  'project-only': { icon: 'github-project', label: 'Project repository only' },
  unverified: { icon: null, label: 'No verified implementation link' }
};

export function codeRelease(paper) {
  const status = paper.codeStatus === 'released' && paper.codeScope === 'partial'
    ? 'partial'
    : paper.codeStatus;
  const { icon, label } = codeReleaseLabels[status] || codeReleaseLabels.unverified;
  const url = status === 'released' || status === 'partial'
    ? paper.code
    : status === 'pending' || status === 'project-only' ? paper.githubRepo : null;
  const github = url && new URL(url).hostname === 'github.com';
  return { icon: github ? icon : url ? 'project' : null, label, url };
}
