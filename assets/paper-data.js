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
