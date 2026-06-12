import { MarkerType } from 'reactflow';

export const PIPELINE_GRID_SIZE = 20;

export const REACT_FLOW_CONFIG = {
  proOptions: { hideAttribution: true },
  connectionLineType: 'smoothstep',
  fitViewPadding: 0.2,
  snapGrid: [PIPELINE_GRID_SIZE, PIPELINE_GRID_SIZE],
  canvasStyle: { width: '100%', height: '100%' },
};

export const REACT_FLOW_THEME = {
  backgroundColor: '#2d3a4f',
  minimapNodeColor: '#6c5ce7',
  minimapMaskColor: 'rgba(15, 20, 25, 0.8)',
};

export const EDGE_DEFAULTS = {
  type: 'smoothstep',
  animated: true,
  markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
};
