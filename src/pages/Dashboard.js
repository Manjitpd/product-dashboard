import React, { useState, useEffect, useCallback } from 'react';
import { getProducts, getCategories, addProduct, updateProduct, deleteProduct } from '../services/api';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import Notification from '../components/Notification';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  // Wrap functions in useCallback to prevent infinite re-renders
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getProducts();
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
      showNotification('Error fetching products', 'error');
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await getCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }, []);

  const filterProducts = useCallback(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]); // Add the functions as dependencies

  useEffect(() => {
    filterProducts();
  }, [filterProducts]); // Add filterProducts as a dependency

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleAddProduct = async (productData) => {
    try {
      // Add a default rating for new products
      const productWithRating = {
        ...productData,
        rating: { rate: 4.5, count: 100 } // Default rating
      };
      
      const response = await addProduct(productWithRating);
      setProducts(prev => [response.data, ...prev]);
      setShowAddModal(false);
      showNotification('Product added successfully!', 'success');
    } catch (error) {
      console.error('Error adding product:', error);
      showNotification('Error adding product', 'error');
    }
  };

  const handleEditProduct = async (productData) => {
    try {
      const response = await updateProduct(editingProduct.id, {
        ...productData,
        rating: editingProduct.rating // Preserve the rating
      });
      
      setProducts(prev => 
        prev.map(product => 
          product.id === editingProduct.id ? response.data : product
        )
      );
      setShowEditModal(false);
      setEditingProduct(null);
      showNotification('Product updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating product:', error);
      showNotification('Error updating product', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    
    try {
      await deleteProduct(id);
      setProducts(prev => prev.filter(product => product.id !== id));
      showNotification('Product deleted successfully!', 'success');
    } catch (error) {
      console.error('Error deleting product:', error);
      showNotification('Error deleting product', 'error');
    }
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setShowEditModal(true);
  };

  return (
    <div className="container">
      <Header onAddProduct={() => setShowAddModal(true)} />
      
      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
      />

      {loading ? (
        <div className="loading">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading products...</p>
        </div>
      ) : (
        <div className="products-container">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onEdit={openEditModal}
                onDelete={handleDeleteProduct}
              />
            ))
          ) : (
            <div className="loading">
              <i className="fas fa-exclamation-circle"></i>
              <p>No products found. Try a different search.</p>
            </div>
          )}
        </div>
      )}

      {showAddModal && (
        <ProductModal
          title="Add New Product"
          categories={categories}
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddProduct}
        />
      )}

      {showEditModal && (
        <ProductModal
          title="Edit Product"
          categories={categories}
          product={editingProduct}
          onClose={() => {
            setShowEditModal(false);
            setEditingProduct(null);
          }}
          onSubmit={handleEditProduct}
        />
      )}

      {notification.show && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
        />
      )}
    </div>
  );
};

export default Dashboard;