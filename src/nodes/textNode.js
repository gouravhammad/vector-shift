import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

const extractVariables = (text) => {
  const variables = [];
  const seen = new Set();
  let match;

  while ((match = VARIABLE_REGEX.exec(text)) !== null) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      variables.push(name);
    }
  }

  return variables;
};

const getHandleTop = (index, total) => {
  if (total <= 1) return '50%';
  return `${((index + 1) / (total + 1)) * 100}%`;
};

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const nodeRef = useRef(null);

  const variables = extractVariables(text);

  useEffect(() => {
    const textarea = textareaRef.current;
    const node = nodeRef.current;
    if (!textarea || !node) return;

    textarea.style.height = 'auto';
    const newHeight = Math.max(60, textarea.scrollHeight);
    textarea.style.height = `${newHeight}px`;

    const contentWidth = Math.max(200, textarea.scrollWidth + 48);
    node.style.width = `${Math.min(contentWidth, 400)}px`;
    node.style.minHeight = `${newHeight + 80}px`;
  }, [text]);

  const handles = [
    ...variables.map((variable, index) => ({
      type: 'target',
      name: variable,
      id: `${id}-${variable}`,
      position: 'left',
      style: { top: getHandleTop(index, variables.length) },
    })),
    { type: 'source', name: 'output', position: 'right' },
  ];

  return (
    <BaseNode
      id={id}
      title="Text"
      subtitle="Template with variables"
      handles={handles}
      className="node-text"
      nodeRef={nodeRef}
      style={{ minWidth: 200, minHeight: 120 }}
    >
      <div className="text-node-container">
        <label className="pipeline-field">
          <span className="pipeline-field-label">Text</span>
          <textarea
            ref={textareaRef}
            className="pipeline-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Use {{variable}} for inputs"
            rows={2}
          />
        </label>
        {variables.length > 0 && (
          <div className="text-node-variables">
            Variables: {variables.join(', ')}
          </div>
        )}
      </div>
    </BaseNode>
  );
};
