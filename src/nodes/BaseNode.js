import { Handle, Position } from 'reactflow';

const POSITION_MAP = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

export const BaseNode = ({
  id,
  title,
  subtitle,
  handles = [],
  children,
  className = '',
  style = {},
  nodeRef,
}) => {
  const targetHandles = handles.filter((h) => h.type === 'target');
  const sourceHandles = handles.filter((h) => h.type === 'source');

  return (
    <div ref={nodeRef} className={`pipeline-node ${className}`} style={style}>
      {targetHandles.map((handle) => (
        <Handle
          key={handle.id || `${id}-${handle.name}`}
          type="target"
          position={POSITION_MAP[handle.position] || Position.Left}
          id={handle.id || `${id}-${handle.name}`}
          style={handle.style}
          className="pipeline-handle"
        />
      ))}

      <div className="pipeline-node-header">
        <span className="pipeline-node-title">{title}</span>
        {subtitle && <span className="pipeline-node-subtitle">{subtitle}</span>}
      </div>

      <div className="pipeline-node-body">{children}</div>

      {sourceHandles.map((handle) => (
        <Handle
          key={handle.id || `${id}-${handle.name}`}
          type="source"
          position={POSITION_MAP[handle.position] || Position.Right}
          id={handle.id || `${id}-${handle.name}`}
          style={handle.style}
          className="pipeline-handle"
        />
      ))}
    </div>
  );
};
