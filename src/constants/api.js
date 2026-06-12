export const API_BASE_URL = 'http://localhost:8000';

export const API_ENDPOINTS = {
  PARSE_PIPELINE: `${API_BASE_URL}/pipelines/parse`,
};

export const API_ERROR_HINTS = {
  BACKEND_UNAVAILABLE:
    'Make sure the backend is running on port 8000 (uvicorn main:app --reload).',
};
