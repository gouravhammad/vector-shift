import { createSlice } from '@reduxjs/toolkit';
import { addEdge, applyNodeChanges, applyEdgeChanges } from 'reactflow';
import { EDGE_DEFAULTS } from '../constants/pipeline';

const initialState = {
  nodes: [],
  edges: [],
  nodeIDs: {},
};

const removeEdgesForNodes = (edges, nodeIds) =>
  edges.filter((edge) => !nodeIds.includes(edge.source) && !nodeIds.includes(edge.target));

const pipelineSlice = createSlice({
  name: 'pipeline',
  initialState,
  reducers: {
    onNodesChange: (state, action) => {
      const changes = action.payload;
      const removedIds = changes
        .filter((change) => change.type === 'remove')
        .map((change) => change.id);

      state.nodes = applyNodeChanges(changes, state.nodes);

      if (removedIds.length > 0) {
        state.edges = removeEdgesForNodes(state.edges, removedIds);
      }
    },
    onEdgesChange: (state, action) => {
      state.edges = applyEdgeChanges(action.payload, state.edges);
    },
    onConnect: (state, action) => {
      state.edges = addEdge({ ...action.payload, ...EDGE_DEFAULTS }, state.edges);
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
    deleteNode: (state, action) => {
      const nodeId = action.payload;
      state.nodes = state.nodes.filter((node) => node.id !== nodeId);
      state.edges = removeEdgesForNodes(state.edges, [nodeId]);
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
  deleteNode,
} = pipelineSlice.actions;

export default pipelineSlice.reducer;
