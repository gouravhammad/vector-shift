import { createNode } from './createNode';

export const ConditionNode = createNode({
  title: 'Condition',
  subtitle: 'Branch on boolean',
  className: 'node-condition',
  getInitialState: ({ data }) => ({
    expression: data?.expression || 'value > 0',
  }),
  getHandles: ({ id }) => [
    { type: 'target', name: 'value', position: 'left' },
    { type: 'source', name: 'true', position: 'right', style: { top: '35%' } },
    { type: 'source', name: 'false', position: 'right', style: { top: '65%' } },
  ],
  renderContent: ({ state, updateState }) => (
    <label className="pipeline-field">
      <span className="pipeline-field-label">Expression</span>
      <input
        type="text"
        className="pipeline-input"
        value={state.expression}
        onChange={(e) => updateState('expression', e.target.value)}
        placeholder="e.g. value > 0"
      />
    </label>
  ),
});
