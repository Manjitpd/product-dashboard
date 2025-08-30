import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

// Get all products from API
export const getProducts = () => {
  return axios.get(`${API_BASE_URL}/products`);
};

// Get all categories from API
export const getCategories = () => {
  return axios.get(`${API_BASE_URL}/products/categories`);
};

// Add a new product (mocked)
export const addProduct = (product) => {
  // In a real app: return axios.post(`${API_BASE_URL}/products`, product);
  return Promise.resolve({ 
    data: { 
      ...product, 
      id: Math.floor(Math.random() * 1000),
      rating: product.rating || { rate: 4.5, count: 100 } // Ensure rating exists
    } 
  });
};

// Update a product (mocked)
export const updateProduct = (id, product) => {
  // In a real app: return axios.put(`${API_BASE_URL}/products/${id}`, product);
  return Promise.resolve({ 
    data: {
      ...product,
      id: id // Preserve the original ID
    }
  });
};

// Delete a product (mocked)
export const deleteProduct = (id) => {
  // In a real app: return axios.delete(`${API_BASE_URL}/products/${id}`);
  return Promise.resolve();
};