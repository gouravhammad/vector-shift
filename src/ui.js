import { useSelector } from 'react-redux';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { nodeTypes } from './config/nodeTypes';
import { usePipelineCanvas } from './hooks/usePipelineCanvas';
import {
  PIPELINE_GRID_SIZE,
  REACT_FLOW_CONFIG,
  REACT_FLOW_THEME,
} from './constants/pipeline';

import 'reactflow/dist/style.css';

export const PipelineUI = () => {
  const nodes = useSelector((state) => state.pipeline.nodes);
  const edges = useSelector((state) => state.pipeline.edges);
  const {
    reactFlowWrapper,
    handleNodesChange,
    handleEdgesChange,
    handleConnect,
    onInit,
    onDrop,
    onDragOver,
  } = usePipelineCanvas();

  return (
    <div ref={reactFlowWrapper} className="pipeline-canvas">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={handleNodesChange}
        onEdgesChange={handleEdgesChange}
        onConnect={handleConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={onInit}
        nodeTypes={nodeTypes}
        proOptions={REACT_FLOW_CONFIG.proOptions}
        snapGrid={REACT_FLOW_CONFIG.snapGrid}
        connectionLineType={REACT_FLOW_CONFIG.connectionLineType}
        style={REACT_FLOW_CONFIG.canvasStyle}
      >
        <Background color={REACT_FLOW_THEME.backgroundColor} gap={PIPELINE_GRID_SIZE} />
        <Controls />
        <MiniMap
          nodeColor={REACT_FLOW_THEME.minimapNodeColor}
          maskColor={REACT_FLOW_THEME.minimapMaskColor}
        />
      </ReactFlow>
    </div>
  );
};
