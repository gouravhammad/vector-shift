import { useState } from 'react';
import { BaseNode } from './BaseNode';

/**
 * Factory for creating pipeline nodes with shared layout, handles, and styling.
 *
 * @param {Object} config
 * @param {string} config.title - Node header title
 * @param {string} [config.subtitle] - Optional subtitle under title
 * @param {string} [config.className] - Extra CSS class for node theming
 * @param {Function} [config.getHandles] - ({ id, state }) => handle definitions
 * @param {Function} [config.getInitialState] - ({ id, data }) => local state object
 * @param {Function} config.renderContent - ({ id, data, state, setState }) => node body
 */
export const createNode = ({
  title,
  subtitle,
  className = '',
  getHandles = () => [],
  getInitialState = () => ({}),
  renderContent,
}) => {
  const NodeComponent = ({ id, data }) => {
    const [state, setState] = useState(() => getInitialState({ id, data }));

    const updateState = (key, value) => {
      setState((prev) => ({ ...prev, [key]: value }));
    };

    const handles = getHandles({ id, state });

    return (
      <BaseNode
        id={id}
        title={title}
        subtitle={subtitle}
        handles={handles}
        className={className}
      >
        {renderContent({ id, data, state, setState, updateState })}
      </BaseNode>
    );
  };

  NodeComponent.displayName = `${title.replace(/\s+/g, '')}Node`;
  return NodeComponent;
};
