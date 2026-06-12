import { configureStore } from '@reduxjs/toolkit';
import pipelineReducer from './pipelineSlice';

export const store = configureStore({
  reducer: {
    pipeline: pipelineReducer,
  },
});
