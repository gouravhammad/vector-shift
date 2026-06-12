import { createNode } from './createNode';

export const MergeNode = createNode({
  title: 'Merge',
  subtitle: 'Combine multiple inputs',
  className: 'node-merge',
  getInitialState: ({ data }) => ({
    strategy: data?.strategy || 'concat',
  }),
  getHandles: ({ id }) => [
    { type: 'target', name: 'inputA', position: 'left', style: { top: '30%' } },
    { type: 'target', name: 'inputB', position: 'left', style: { top: '70%' } },
    { type: 'source', name: 'merged', position: 'right' },
  ],
  renderContent: ({ state, updateState }) => (
    <>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Strategy</span>
        <select
          className="pipeline-select"
          value={state.strategy}
          onChange={(e) => updateState('strategy', e.target.value)}
        >
          <option value="concat">Concatenate</option>
          <option value="zip">Zip</option>
          <option value="merge">Deep merge</option>
        </select>
      </label>
      <p className="pipeline-node-description">Waits for both inputs before continuing.</p>
    </>
  ),
});
