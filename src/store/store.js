import { configureStore } from '@reduxjs/toolkit';
import productReducer from './productSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['products/fetchProducts/pending', 'products/fetchProducts/fulfilled', 'products/fetchProducts/rejected'],
      },
    }),
});

export default store;
