import { createNode } from './createNode';

export const LLMNode = createNode({
  title: 'LLM',
  subtitle: 'Large language model',
  className: 'node-llm',
  getHandles: ({ id }) => [
    { type: 'target', name: 'system', position: 'left', style: { top: '33%' } },
    { type: 'target', name: 'prompt', position: 'left', style: { top: '66%' } },
    { type: 'source', name: 'response', position: 'right' },
  ],
  renderContent: () => (
    <p className="pipeline-node-description">
      Connect system and prompt inputs to generate a response.
    </p>
  ),
});
