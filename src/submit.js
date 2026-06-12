import { useState } from 'react';
import { useSelector } from 'react-redux';
import { ResultModal } from './components/ResultModal';

const API_URL = 'http://localhost:8000/pipelines/parse';

export const SubmitButton = () => {
  const nodes = useSelector((state) => state.pipeline.nodes);
  const edges = useSelector((state) => state.pipeline.edges);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState({ isOpen: false, type: null, data: null });

  const closeModal = () => {
    setModal({ isOpen: false, type: null, data: null });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch(API_URL, {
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
        type: 'success',
        data: { num_nodes, num_edges, is_dag },
      });
    } catch (error) {
      setModal({
        isOpen: true,
        type: 'error',
        data: {
          message: error.message,
          hint: 'Make sure the backend is running on port 8000 (uvicorn main:app --reload).',
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="submit-section">
        <button
          type="button"
          className="submit-button"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Pipeline'}
        </button>
      </div>

      <ResultModal
        isOpen={modal.isOpen}
        onClose={closeModal}
        type={modal.type}
        data={modal.data}
      />
    </>
  );
};
