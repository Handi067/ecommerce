import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: localStorage.getItem('shopedia_theme') || 'light',
  toast: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('shopedia_theme', state.theme);
    },
    showToast(state, action) {
      state.toast = { id: Date.now(), type: action.payload.type || 'info', message: action.payload.message };
    },
    clearToast(state) {
      state.toast = null;
    },
  },
});

export const { clearToast, showToast, toggleTheme } = uiSlice.actions;
export default uiSlice.reducer;
