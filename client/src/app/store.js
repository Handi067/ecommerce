import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import cartReducer from '../features/cart/cartSlice';
import marketplaceReducer from '../features/marketplace/marketplaceSlice';
import enterpriseReducer from '../features/enterprise/enterpriseSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    marketplace: marketplaceReducer,
    enterprise: enterpriseReducer,
    ui: uiReducer,
  },
});
