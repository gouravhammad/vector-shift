import { useState, useRef, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import {
  onNodesChange,
  onEdgesChange,
  onConnect,
  addNodeFromDrop,
} from '../store/pipelineSlice';
import { DND_CONFIG } from '../constants/nodes';
import { REACT_FLOW_CONFIG } from '../constants/pipeline';

export const usePipelineCanvas = () => {
  const dispatch = useDispatch();
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const handleNodesChange = useCallback(
    (changes) => dispatch(onNodesChange(changes)),
    [dispatch]
  );

  const handleEdgesChange = useCallback(
    (changes) => dispatch(onEdgesChange(changes)),
    [dispatch]
  );

  const handleConnect = useCallback(
    (connection) => dispatch(onConnect(connection)),
    [dispatch]
  );

  const onInit = useCallback((instance) => {
    setReactFlowInstance(instance);
    instance.fitView({ padding: REACT_FLOW_CONFIG.fitViewPadding });
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current?.getBoundingClientRect();
      const transferData = event?.dataTransfer?.getData(DND_CONFIG.mimeType);

      if (!transferData || !reactFlowInstance || !reactFlowBounds) {
        return;
      }

      const appData = JSON.parse(transferData);
      const type = appData?.nodeType;

      if (!type) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      dispatch(addNodeFromDrop({ type, position }));
    },
    [reactFlowInstance, dispatch]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = DND_CONFIG.effect;
  }, []);

  return {
    reactFlowWrapper,
    handleNodesChange,
    handleEdgesChange,
    handleConnect,
    onInit,
    onDrop,
    onDragOver,
  };
};
