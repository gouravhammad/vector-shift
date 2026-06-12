import { Handle, Position } from 'reactflow';
import { useDispatch } from 'react-redux';
import { HANDLE_POSITION_MAP } from '../constants/handles';
import { NODE_ACTIONS } from '../constants/nodes';
import { deleteNode } from '../store/pipelineSlice';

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
  const dispatch = useDispatch();
  const targetHandles = handles.filter((h) => h.type === 'target');
  const sourceHandles = handles.filter((h) => h.type === 'source');

  const handleDelete = (event) => {
    event.stopPropagation();
    dispatch(deleteNode(id));
  };

  return (
    <div ref={nodeRef} className={`pipeline-node ${className}`} style={style}>
      {targetHandles.map((handle) => (
        <Handle
          key={handle.id || `${id}-${handle.name}`}
          type="target"
          position={HANDLE_POSITION_MAP[handle.position] || Position.Left}
          id={handle.id || `${id}-${handle.name}`}
          style={handle.style}
          className="pipeline-handle"
        />
      ))}

      <div className="pipeline-node-header">
        <div className="pipeline-node-header-content">
          <span className="pipeline-node-title">{title}</span>
          {subtitle && <span className="pipeline-node-subtitle">{subtitle}</span>}
        </div>
        <button
          type="button"
          className="pipeline-node-delete nodrag"
          onClick={handleDelete}
          aria-label={NODE_ACTIONS.deleteAriaLabel}
          title="Delete node"
        >
          ×
        </button>
      </div>

      <div className="pipeline-node-body">{children}</div>

      {sourceHandles.map((handle) => (
        <Handle
          key={handle.id || `${id}-${handle.name}`}
          type="source"
          position={HANDLE_POSITION_MAP[handle.position] || Position.Right}
          id={handle.id || `${id}-${handle.name}`}
          style={handle.style}
          className="pipeline-handle"
        />
      ))}
    </div>
  );
};
