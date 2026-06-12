export const NODE_TYPE = {
  INPUT: 'customInput',
  LLM: 'llm',
  OUTPUT: 'customOutput',
  TEXT: 'text',
  FILTER: 'filter',
  TRANSFORM: 'transform',
  API: 'api',
  CONDITION: 'condition',
  DELAY: 'delay',
  MERGE: 'merge',
};

export const NODE_REGISTRY = [
  { type: NODE_TYPE.INPUT, label: 'Input', className: 'node-input' },
  { type: NODE_TYPE.LLM, label: 'LLM', className: 'node-llm' },
  { type: NODE_TYPE.OUTPUT, label: 'Output', className: 'node-output' },
  { type: NODE_TYPE.TEXT, label: 'Text', className: 'node-text' },
  { type: NODE_TYPE.FILTER, label: 'Filter', className: 'node-filter' },
  { type: NODE_TYPE.TRANSFORM, label: 'Transform', className: 'node-transform' },
  { type: NODE_TYPE.API, label: 'API', className: 'node-api' },
  { type: NODE_TYPE.CONDITION, label: 'Condition', className: 'node-condition' },
  { type: NODE_TYPE.DELAY, label: 'Delay', className: 'node-delay' },
  { type: NODE_TYPE.MERGE, label: 'Merge', className: 'node-merge' },
];

export const DND_CONFIG = {
  mimeType: 'application/reactflow',
  effectAllowed: 'move',
  effect: 'move',
};

export const NODE_ACTIONS = {
  deleteAriaLabel: 'Remove node from canvas',
};
