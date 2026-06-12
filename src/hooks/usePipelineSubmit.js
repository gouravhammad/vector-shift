import { useState } from 'react';
import { useSelector } from 'react-redux';
import { API_ENDPOINTS, API_ERROR_HINTS } from '../constants/api';
import { MODAL_TYPE } from '../constants/modal';

const INITIAL_MODAL_STATE = { isOpen: false, type: null, data: null };

export const usePipelineSubmit = () => {
  const nodes = useSelector((state) => state.pipeline.nodes);
  const edges = useSelector((state) => state.pipeline.edges);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState(INITIAL_MODAL_STATE);

  const closeModal = () => setModal(INITIAL_MODAL_STATE);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch(API_ENDPOINTS.PARSE_PIPELINE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const { num_nodes, num_edges, is_dag } = await response.json();

      setModal({
        isOpen: true,
        type: MODAL_TYPE.SUCCESS,
        data: { num_nodes, num_edges, is_dag },
      });
    } catch (error) {
      setModal({
        isOpen: true,
        type: MODAL_TYPE.ERROR,
        data: {
          message: error.message,
          hint: API_ERROR_HINTS.BACKEND_UNAVAILABLE,
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, modal, closeModal, handleSubmit };
};
