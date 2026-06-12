import { DND_CONFIG } from './constants/nodes';

export const DraggableNode = ({ type, label, className = '' }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData(DND_CONFIG.mimeType, JSON.stringify(appData));
    event.dataTransfer.effectAllowed = DND_CONFIG.effectAllowed;
  };

  return (
    <div
      className={`draggable-node ${className}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="draggable-node-label">{label}</span>
    </div>
  );
};
