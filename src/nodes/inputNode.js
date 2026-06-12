import { createNode } from './createNode';

export const InputNode = createNode({
  title: 'Input',
  subtitle: 'Pipeline entry point',
  className: 'node-input',
  getInitialState: ({ id, data }) => ({
    inputName: data?.inputName || id.replace('customInput-', 'input_'),
    inputType: data?.inputType || 'Text',
  }),
  getHandles: ({ id }) => [
    { type: 'source', name: 'value', position: 'right' },
  ],
  renderContent: ({ state, updateState }) => (
    <>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Name</span>
        <input
          type="text"
          className="pipeline-input"
          value={state.inputName}
          onChange={(e) => updateState('inputName', e.target.value)}
        />
      </label>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Type</span>
        <select
          className="pipeline-select"
          value={state.inputType}
          onChange={(e) => updateState('inputType', e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </>
  ),
});
