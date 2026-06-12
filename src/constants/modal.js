export const MODAL_TYPE = {
  SUCCESS: 'success',
  ERROR: 'error',
};

export const MODAL_COPY = {
  success: {
    title: 'Pipeline Analysis Complete',
    subtitle: 'Your pipeline was parsed successfully.',
    buttonLabel: 'Got it',
    dagWarning:
      'This pipeline contains a cycle. Remove circular connections to make it a valid DAG.',
  },
  error: {
    title: 'Submission Failed',
    subtitle: 'We could not analyze your pipeline.',
    buttonLabel: 'Close',
  },
  stats: {
    nodes: 'Nodes',
    edges: 'Edges',
    validDag: 'Valid DAG',
    invalidDag: 'Not a DAG',
  },
};
