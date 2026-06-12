import { createNode } from './createNode';

export const OutputNode = createNode({
  title: 'Output',
  subtitle: 'Pipeline result',
  className: 'node-output',
  getInitialState: ({ id, data }) => ({
    outputName: data?.outputName || id.replace('customOutput-', 'output_'),
    outputType: data?.outputType || 'Text',
  }),
  getHandles: ({ id }) => [
    { type: 'target', name: 'value', position: 'left' },
  ],
  renderContent: ({ state, updateState }) => (
    <>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Name</span>
        <input
          type="text"
          className="pipeline-input"
          value={state.outputName}
          onChange={(e) => updateState('outputName', e.target.value)}
        />
      </label>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Type</span>
        <select
          className="pipeline-select"
          value={state.outputType}
          onChange={(e) => updateState('outputType', e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </>
  ),
});
