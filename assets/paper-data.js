const topicLabels = {
  vla: 'Vision-Language-Action Models',
  rsi: 'Robot Learning and Self-Improvement',
  'world-model': 'World Models',
  'data-perception': 'Data and Perception',
  'robot-learning': 'Robot Learning',
  humanoid: 'Humanoid Control',
  benchmark: 'Benchmark'
};

export function paperTopics(paper) {
  return [...new Set((paper.tags || []).map(tag => topicLabels[tag.toLowerCase()] || tag))];
}

export const dataRoles = {
  training: 'Training',
  evaluation: 'Evaluation',
  'dataset-introduced': 'Introduced dataset or benchmark',
  simulator: 'Simulation environment',
  'data-collection': 'Data collection',
  'analysis-input': 'Analysis input'
};

export const dataStatuses = {
  documented: 'Data documented in the sources',
  partial: 'Data documented in part',
  'not-applicable': 'No experimental dataset',
  unverified: 'Data could not be verified'
};

export function groupData(paper) {
  const entries = paper.datasetReview?.entries || [];
  return Object.entries(dataRoles)
    .map(([role, label]) => ({ label, items: entries.filter(item => item.role === role) }))
    .filter(group => group.items.length);
}
