import { createNode } from './createNode';

export const FilterNode = createNode({
  title: 'Filter',
  subtitle: 'Filter data by condition',
  className: 'node-filter',
  getInitialState: ({ data }) => ({
    condition: data?.condition || 'contains',
    value: data?.value || '',
  }),
  getHandles: ({ id }) => [
    { type: 'target', name: 'input', position: 'left' },
    { type: 'source', name: 'matched', position: 'right', style: { top: '35%' } },
    { type: 'source', name: 'unmatched', position: 'right', style: { top: '65%' } },
  ],
  renderContent: ({ state, updateState }) => (
    <>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Condition</span>
        <select
          className="pipeline-select"
          value={state.condition}
          onChange={(e) => updateState('condition', e.target.value)}
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts with</option>
        </select>
      </label>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Value</span>
        <input
          type="text"
          className="pipeline-input"
          value={state.value}
          onChange={(e) => updateState('value', e.target.value)}
        />
      </label>
    </>
  ),
});
