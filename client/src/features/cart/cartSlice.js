import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiFetch } from '../../lib/api';

export const fetchCart = createAsyncThunk('cart/fetchCart', () => apiFetch('/cart'));
export const addToCart = createAsyncThunk('cart/addToCart', (productId) =>
  apiFetch('/cart', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity: 1 }),
  }),
);
export const checkout = createAsyncThunk('cart/checkout', (payload) =>
  apiFetch('/checkout', {
    method: 'POST',
    body: JSON.stringify(payload),
  }),
);

const recalcCart = (items) => ({
  totalItems: items.reduce((sum, line) => sum + (line.quantity || 0), 0),
  totalPrice: items.reduce((sum, line) => sum + (line.subtotal || line.price * line.quantity || 0), 0),
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], totalItems: 0, totalPrice: 0, lastOrder: null, status: 'idle' },
  reducers: {
    removeItem(state, action) {
      const items = state.items.filter((item) => item.id !== action.payload);
      const totals = recalcCart(items);
      state.items = items;
      state.totalItems = totals.totalItems;
      state.totalPrice = totals.totalPrice;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => ({ ...state, ...action.payload }))
      .addCase(addToCart.fulfilled, (state, action) => ({ ...state, ...action.payload }))
      .addCase(checkout.fulfilled, (state, action) => {
        state.items = [];
        state.totalItems = 0;
        state.totalPrice = 0;
        state.lastOrder = action.payload;
      });
  },
});

export const { removeItem } = cartSlice.actions;
export default cartSlice.reducer;
