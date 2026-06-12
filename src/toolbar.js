import { DraggableNode } from './draggableNode';

const NODE_TYPES = [
  { type: 'customInput', label: 'Input', className: 'node-input' },
  { type: 'llm', label: 'LLM', className: 'node-llm' },
  { type: 'customOutput', label: 'Output', className: 'node-output' },
  { type: 'text', label: 'Text', className: 'node-text' },
  { type: 'filter', label: 'Filter', className: 'node-filter' },
  { type: 'transform', label: 'Transform', className: 'node-transform' },
  { type: 'api', label: 'API', className: 'node-api' },
  { type: 'condition', label: 'Condition', className: 'node-condition' },
  { type: 'delay', label: 'Delay', className: 'node-delay' },
  { type: 'merge', label: 'Merge', className: 'node-merge' },
];

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="pipeline-toolbar-title">Drag nodes onto the canvas</div>
      <div className="pipeline-toolbar-nodes">
        {NODE_TYPES.map(({ type, label, className }) => (
          <DraggableNode key={type} type={type} label={label} className={className} />
        ))}
      </div>
    </div>
  );
};
