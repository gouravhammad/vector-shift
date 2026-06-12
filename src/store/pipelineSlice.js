import { createSlice } from '@reduxjs/toolkit';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';

const initialState = {
  nodes: [],
  edges: [],
  nodeIDs: {},
};

const pipelineSlice = createSlice({
  name: 'pipeline',
  initialState,
  reducers: {
    onNodesChange: (state, action) => {
      state.nodes = applyNodeChanges(action.payload, state.nodes);
    },
    onEdgesChange: (state, action) => {
      state.edges = applyEdgeChanges(action.payload, state.edges);
    },
    onConnect: (state, action) => {
      state.edges = addEdge(
        {
          ...action.payload,
          type: 'smoothstep',
          animated: true,
          markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
        },
        state.edges
      );
    },
    addNode: (state, action) => {
      state.nodes.push(action.payload);
    },
    addNodeFromDrop: (state, action) => {
      const { type, position } = action.payload;

      if (state.nodeIDs[type] === undefined) {
        state.nodeIDs[type] = 0;
      }
      state.nodeIDs[type] += 1;

      const nodeID = `${type}-${state.nodeIDs[type]}`;
      state.nodes.push({
        id: nodeID,
        type,
        position,
        data: { id: nodeID, nodeType: type },
      });
    },
    updateNodeField: (state, action) => {
      const { nodeId, fieldName, fieldValue } = action.payload;
      const node = state.nodes.find((n) => n.id === nodeId);
      if (node) {
        node.data = { ...node.data, [fieldName]: fieldValue };
      }
    },
  },
});

export const {
  onNodesChange,
  onEdgesChange,
  onConnect,
  addNode,
  addNodeFromDrop,
  updateNodeField,
} = pipelineSlice.actions;

export default pipelineSlice.reducer;
