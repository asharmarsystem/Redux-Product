import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import { PRODUCT_ENDPOINTS } from '../constants/apiConstants';
import './ProductList.css';

function ProductList() {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        // Dispatch with default endpoint (GET_ALL_PRODUCTS)
        dispatch(fetchProducts());

        // Examples of other ways to call different endpoints:

        // 1. Get all products with pagination
        // dispatch(fetchProducts({ 
        //   endpoint: PRODUCT_ENDPOINTS.GET_ALL_PRODUCTS,
        //   params: { skip: 0, limit: 10 }
        // }));

        // 2. Search products
        // dispatch(fetchProducts({ 
        //   endpoint: PRODUCT_ENDPOINTS.SEARCH_PRODUCTS,
        //   query: 'laptop',
        //   params: { limit: 10 }
        // }));

        // 3. Get product by category
        // dispatch(fetchProducts({ 
        //   endpoint: PRODUCT_ENDPOINTS.GET_PRODUCTS_BY_CATEGORY,
        //   category: 'smartphones',
        //   params: { skip: 0, limit: 10 }
        // }));

        // 4. Get product by ID
        // dispatch(fetchProducts({ 
        //   endpoint: PRODUCT_ENDPOINTS.GET_PRODUCT_BY_ID,
        //   id: 1
        // }));

        // 5. Get all categories
        // dispatch(fetchProducts({ 
        //   endpoint: PRODUCT_ENDPOINTS.GET_CATEGORIES
        // }));
    }, [dispatch]);

    if (loading) {
        return <div className="loading">Loading products...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="product-container">
            <h1>Products from DummyJSON API</h1>
            <div className="products-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <img src={product.thumbnail} alt={product.title} className="product-image" />
                        <h2>{product.title}</h2>
                        <p className="description">{product.description}</p>
                        <p className="price">Price: ${product.price}</p>
                        <p className="rating">Rating: {product.rating} ⭐</p>
                        <p className="stock">Stock: {product.stock}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;
