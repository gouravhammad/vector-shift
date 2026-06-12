import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { TEXT_NODE_DEFAULTS } from '../constants/textNode';
import { extractVariables, getHandleTop } from '../utils/textNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || TEXT_NODE_DEFAULTS.text);
  const textareaRef = useRef(null);
  const nodeRef = useRef(null);

  const variables = extractVariables(text);

  useEffect(() => {
    const textarea = textareaRef.current;
    const node = nodeRef.current;
    if (!textarea || !node) return;

    textarea.style.height = 'auto';
    const newHeight = Math.max(TEXT_NODE_DEFAULTS.minTextareaHeight, textarea.scrollHeight);
    textarea.style.height = `${newHeight}px`;

    const contentWidth = Math.max(
      TEXT_NODE_DEFAULTS.minWidth,
      textarea.scrollWidth + TEXT_NODE_DEFAULTS.widthPadding
    );
    node.style.width = `${Math.min(contentWidth, TEXT_NODE_DEFAULTS.maxWidth)}px`;
    node.style.minHeight = `${newHeight + TEXT_NODE_DEFAULTS.heightPadding}px`;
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
      style={{
        minWidth: TEXT_NODE_DEFAULTS.minWidth,
        minHeight: TEXT_NODE_DEFAULTS.minHeight,
      }}
    >
      <div className="text-node-container">
        <label className="pipeline-field">
          <span className="pipeline-field-label">Text</span>
          <textarea
            ref={textareaRef}
            className="pipeline-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={TEXT_NODE_DEFAULTS.placeholder}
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
