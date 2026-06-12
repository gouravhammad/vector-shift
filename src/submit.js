import { ResultModal } from './components/ResultModal';
import { usePipelineSubmit } from './hooks/usePipelineSubmit';
import { SUBMIT_CONFIG } from './constants/app';

export const SubmitButton = () => {
  const { isSubmitting, modal, closeModal, handleSubmit } = usePipelineSubmit();

  return (
    <>
      <div className="submit-section">
        <button
          type="button"
          className="submit-button"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? SUBMIT_CONFIG.submittingLabel : SUBMIT_CONFIG.buttonLabel}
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
