import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { apiFetch } from '../../lib/api';

export const fetchProducts = createAsyncThunk('marketplace/fetchProducts', async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  return apiFetch(`/products?${query}`);
});

export const fetchCatalogBoot = createAsyncThunk('marketplace/fetchCatalogBoot', async () => {
  const [categories, flashSale, vouchers, recommendations] = await Promise.all([
    apiFetch('/categories'),
    apiFetch('/flash-sale'),
    apiFetch('/vouchers'),
    apiFetch('/ai/recommendations'),
  ]);

  return { categories, flashSale, vouchers, recommendations: recommendations.recommendations };
});

const marketplaceSlice = createSlice({
  name: 'marketplace',
  initialState: {
    products: [],
    meta: { page: 1, limit: 12, total: 0, hasNextPage: false },
    categories: [],
    flashSale: [],
    vouchers: [],
    recommendations: [],
    filters: { q: '', category: 'all', sort: 'popular', page: 1, limit: 12 },
    status: 'idle',
  },
  reducers: {
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload, page: action.payload.page || 1 };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatalogBoot.fulfilled, (state, action) => {
        state.categories = action.payload.categories;
        state.flashSale = action.payload.flashSale;
        state.vouchers = action.payload.vouchers;
        state.recommendations = action.payload.recommendations;
      })
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = action.payload.items;
        state.meta = action.payload.meta;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

export const { setFilter } = marketplaceSlice.actions;
export default marketplaceSlice.reducer;
