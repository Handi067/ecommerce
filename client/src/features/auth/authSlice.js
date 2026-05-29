import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiFetch } from '../../lib/api';

const savedUser = localStorage.getItem('shopedia_user');

export const login = createAsyncThunk('auth/login', async (payload) => {
  const data = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  localStorage.setItem('shopedia_token', data.token);
  localStorage.setItem('shopedia_user', JSON.stringify(data.user));
  return data.user;
});

export const register = createAsyncThunk('auth/register', async (payload) => {
  const data = await apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  localStorage.setItem('shopedia_token', data.token);
  localStorage.setItem('shopedia_user', JSON.stringify(data.user));
  return data.user;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: savedUser ? JSON.parse(savedUser) : null,
    status: 'idle',
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      localStorage.removeItem('shopedia_token');
      localStorage.removeItem('shopedia_user');
    },
    updateProfile(state, action) {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('shopedia_user', JSON.stringify(state.user));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = 'succeeded';
      });
  },
});

export const { logout, updateProfile } = authSlice.actions;
export default authSlice.reducer;
