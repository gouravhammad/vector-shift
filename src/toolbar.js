import { DraggableNode } from './draggableNode';
import { NODE_REGISTRY } from './constants/nodes';
import { TOOLBAR_CONFIG } from './constants/app';

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="pipeline-toolbar-title">{TOOLBAR_CONFIG.title}</div>
      <div className="pipeline-toolbar-nodes">
        {NODE_REGISTRY.map(({ type, label, className }) => (
          <DraggableNode key={type} type={type} label={label} className={className} />
        ))}
      </div>
    </div>
  );
};
