import { createNode } from './createNode';

export const APINode = createNode({
  title: 'API',
  subtitle: 'HTTP request',
  className: 'node-api',
  getInitialState: ({ data }) => ({
    method: data?.method || 'GET',
    url: data?.url || 'https://api.example.com',
  }),
  getHandles: ({ id }) => [
    { type: 'target', name: 'body', position: 'left', style: { top: '40%' } },
    { type: 'target', name: 'headers', position: 'left', style: { top: '70%' } },
    { type: 'source', name: 'response', position: 'right' },
  ],
  renderContent: ({ state, updateState }) => (
    <>
      <label className="pipeline-field">
        <span className="pipeline-field-label">Method</span>
        <select
          className="pipeline-select"
          value={state.method}
          onChange={(e) => updateState('method', e.target.value)}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>
      <label className="pipeline-field">
        <span className="pipeline-field-label">URL</span>
        <input
          type="text"
          className="pipeline-input"
          value={state.url}
          onChange={(e) => updateState('url', e.target.value)}
        />
      </label>
    </>
  ),
});
