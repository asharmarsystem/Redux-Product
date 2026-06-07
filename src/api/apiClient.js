import apiClient from './apiConfig';
import { PRODUCT_ENDPOINTS, USER_ENDPOINTS, POST_ENDPOINTS, buildUrl } from '../constants/apiConstants';

// API Service - Contains all API call methods
const apiService = {
  // Products API
  products: {
    getAll: (params = {}) => 
      apiClient.get(PRODUCT_ENDPOINTS.GET_ALL_PRODUCTS, { params }),
    
    getById: (id) => 
      apiClient.get(buildUrl(PRODUCT_ENDPOINTS.GET_PRODUCT_BY_ID, { id })),
    
    getByCategory: (category, params = {}) => 
      apiClient.get(buildUrl(PRODUCT_ENDPOINTS.GET_PRODUCTS_BY_CATEGORY, { category }), { params }),
    
    search: (query, params = {}) => 
      apiClient.get(PRODUCT_ENDPOINTS.SEARCH_PRODUCTS, { 
        params: { q: query, ...params } 
      }),
    
    getCategories: () => 
      apiClient.get(PRODUCT_ENDPOINTS.GET_CATEGORIES),
  },

  // Users API
  users: {
    getAll: (params = {}) => 
      apiClient.get(USER_ENDPOINTS.GET_ALL_USERS, { params }),
    
    getById: (id) => 
      apiClient.get(buildUrl(USER_ENDPOINTS.GET_USER_BY_ID, { id })),
    
    getUserPosts: (id) => 
      apiClient.get(buildUrl(USER_ENDPOINTS.GET_USER_POSTS, { id })),
  },

  // Posts API
  posts: {
    getAll: (params = {}) => 
      apiClient.get(POST_ENDPOINTS.GET_ALL_POSTS, { params }),
    
    getById: (id) => 
      apiClient.get(buildUrl(POST_ENDPOINTS.GET_POST_BY_ID, { id })),
  },

  // You can add more API endpoints here
  // Example structure:
  // newFeature: {
  //   getAll: (params) => apiClient.get('/endpoint', { params }),
  //   getById: (id) => apiClient.get(`/endpoint/${id}`),
  // },
};

export default apiService;
