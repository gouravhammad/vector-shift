import { createNode } from './createNode';

export const TransformNode = createNode({
  title: 'Transform',
  subtitle: 'Modify data shape',
  className: 'node-transform',
  getInitialState: ({ data }) => ({
    operation: data?.operation || 'uppercase',
  }),
  getHandles: ({ id }) => [
    { type: 'target', name: 'input', position: 'left' },
    { type: 'source', name: 'output', position: 'right' },
  ],
  renderContent: ({ state, updateState }) => (
    <label className="pipeline-field">
      <span className="pipeline-field-label">Operation</span>
      <select
        className="pipeline-select"
        value={state.operation}
        onChange={(e) => updateState('operation', e.target.value)}
      >
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
        <option value="trim">Trim whitespace</option>
        <option value="reverse">Reverse</option>
      </select>
    </label>
  ),
});
