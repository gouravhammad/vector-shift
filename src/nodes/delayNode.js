import { createNode } from './createNode';

export const DelayNode = createNode({
  title: 'Delay',
  subtitle: 'Pause execution',
  className: 'node-delay',
  getInitialState: ({ data }) => ({
    duration: data?.duration || '1000',
    unit: data?.unit || 'ms',
  }),
  getHandles: ({ id }) => [
    { type: 'target', name: 'input', position: 'left' },
    { type: 'source', name: 'output', position: 'right' },
  ],
  renderContent: ({ state, updateState }) => (
    <div className="pipeline-field-row">
      <label className="pipeline-field pipeline-field-inline">
        <span className="pipeline-field-label">Duration</span>
        <input
          type="number"
          className="pipeline-input"
          value={state.duration}
          onChange={(e) => updateState('duration', e.target.value)}
          min="0"
        />
      </label>
      <label className="pipeline-field pipeline-field-inline">
        <span className="pipeline-field-label">Unit</span>
        <select
          className="pipeline-select"
          value={state.unit}
          onChange={(e) => updateState('unit', e.target.value)}
        >
          <option value="ms">ms</option>
          <option value="s">seconds</option>
        </select>
      </label>
    </div>
  ),
});
