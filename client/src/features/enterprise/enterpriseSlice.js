import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiFetch } from '../../lib/api';

export const fetchEnterpriseSummary = createAsyncThunk('enterprise/fetchSummary', async () => {
  return apiFetch('/enterprise/summary');
});

const enterpriseSlice = createSlice({
  name: 'enterprise',
  initialState: {
    summary: null,
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnterpriseSummary.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEnterpriseSummary.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.summary = action.payload;
      })
      .addCase(fetchEnterpriseSummary.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default enterpriseSlice.reducer;
