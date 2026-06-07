// =====================================================
// API BASE URL
// =====================================================
export const BASE_URL = 'https://dummyjson.com';

// =====================================================
// API ENDPOINTS - PRODUCTS
// =====================================================
export const PRODUCT_ENDPOINTS = {
    GET_ALL_PRODUCTS: '/products',
    GET_PRODUCT_BY_ID: '/products/:id',
    GET_PRODUCTS_BY_CATEGORY: '/products/category/:category',
    SEARCH_PRODUCTS: '/products/search',
    GET_CATEGORIES: '/products/categories',
};

// =====================================================
// API ENDPOINTS - USERS (Example for multiple APIs)
// =====================================================
export const USER_ENDPOINTS = {
    GET_ALL_USERS: '/users',
    GET_USER_BY_ID: '/users/:id',
    GET_USER_POSTS: '/users/:id/posts',
};

// =====================================================
// API ENDPOINTS - POSTS (Example for multiple APIs)
// =====================================================
export const POST_ENDPOINTS = {
    GET_ALL_POSTS: '/posts',
    GET_POST_BY_ID: '/posts/:id',
};

// =====================================================
// API CONFIGURATION
// =====================================================
export const API_CONFIG = {
    TIMEOUT: 10000, // 10 seconds
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 1000, // 1 second
};

// =====================================================
// HELPER FUNCTION TO BUILD URLS
// =====================================================
export const buildUrl = (endpoint, params = {}) => {
    let url = endpoint;

    // Replace URL parameters with actual values
    Object.keys(params).forEach(key => {
        url = url.replace(`:${key}`, params[key]);
    });

    return url;
};

// =====================================================
// EXPORT ALL CONSTANTS
// =====================================================
export default {
    BASE_URL,
    PRODUCT_ENDPOINTS,
    USER_ENDPOINTS,
    POST_ENDPOINTS,
    API_CONFIG,
    buildUrl,
};
