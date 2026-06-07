import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiService from '../api/apiClient';
import { PRODUCT_ENDPOINTS, buildUrl } from '../constants/apiConstants';

// Async Thunk to fetch products using Axios
// You can pass an endpoint configuration object with queries and parameters
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (config = {}, { rejectWithValue }) => {
    try {
      // Default configuration
      const {
        endpoint = PRODUCT_ENDPOINTS.GET_ALL_PRODUCTS,
        params = {},
        id = null,
        category = null,
        query = null,
      } = config;

      let response;

      // Route to appropriate API call based on endpoint
      if (endpoint === PRODUCT_ENDPOINTS.GET_ALL_PRODUCTS) {
        response = await apiService.products.getAll(params);
      } else if (endpoint === PRODUCT_ENDPOINTS.GET_PRODUCT_BY_ID && id) {
        response = await apiService.products.getById(id);
      } else if (endpoint === PRODUCT_ENDPOINTS.GET_PRODUCTS_BY_CATEGORY && category) {
        response = await apiService.products.getByCategory(category, params);
      } else if (endpoint === PRODUCT_ENDPOINTS.SEARCH_PRODUCTS && query) {
        response = await apiService.products.search(query, params);
      } else if (endpoint === PRODUCT_ENDPOINTS.GET_CATEGORIES) {
        response = await apiService.products.getCategories();
      } else {
        response = await apiService.products.getAll(params);
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch products'
      );
    }
  }
);

const initialState = {
  products: [],
  loading: false,
  error: null,
  total: 0,
  skip: 0,
  limit: 0,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.total = action.payload.total;
        state.skip = action.payload.skip;
        state.limit = action.payload.limit;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'An error occurred';
      });
  },
});

export const { clearError } = productSlice.actions;
export default productSlice.reducer;
