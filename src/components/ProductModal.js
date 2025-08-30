import React, { useState, useEffect } from 'react';
import '../styles/Modal.css';

const ProductModal = ({ title, categories, product, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    image: '',
    rating: {
      rate: 0,
      count: 0
    }
  });

  // Pre-fill form when editing an existing product
  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || '',
        price: product.price?.toString() || '',
        description: product.description || '',
        category: product.category || '',
        image: product.image || '',
        rating: product.rating || { rate: 0, count: 0 }
      });
    } else {
      // Reset form when adding a new product
      setFormData({
        title: '',
        price: '',
        description: '',
        category: '',
        image: '',
        rating: {
          rate: 4.5,
          count: 100
        }
      });
    }
  }, [product]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Handle nested rating properties
    if (name.startsWith('rating.')) {
      const ratingField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        rating: {
          ...prev.rating,
          [ratingField]: ratingField === 'rate' ? parseFloat(value) : parseInt(value)
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.title || !formData.price || !formData.description || !formData.category || !formData.image) {
      alert('Please fill in all fields');
      return;
    }

    // Convert price to number and ensure rating is properly formatted
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      rating: {
        rate: parseFloat(formData.rating.rate) || 0,
        count: parseInt(formData.rating.count) || 0
      }
    };

    onSubmit(productData);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="close-btn" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              className="form-control"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Price *</label>
            <input
              type="number"
              name="price"
              className="form-control"
              value={formData.price}
              onChange={handleInputChange}
              min="0"
              step="0.01"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              className="form-control"
              rows="3"
              value={formData.description}
              onChange={handleInputChange}
              required
            ></textarea>
          </div>
          
          <div className="form-group">
            <label>Category *</label>
            <select
              name="category"
              className="form-control"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select a category</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Image URL *</label>
            <input
              type="url"
              name="image"
              className="form-control"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>

          {/* Rating Fields - Added after Image URL */}
          <div className="form-group">
            <label>Rating (0-5)</label>
            <input
              type="number"
              name="rating.rate"
              className="form-control"
              value={formData.rating.rate}
              onChange={handleInputChange}
              min="0"
              max="5"
              step="0.1"
            />
          </div>

          <div className="form-group">
            <label>Rating Count</label>
            <input
              type="number"
              name="rating.count"
              className="form-control"
              value={formData.rating.count}
              onChange={handleInputChange}
              min="0"
            />
          </div>
          
          <div className="form-actions">
            <button 
              type="button" 
              className="btn"
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {product ? 'Update Product' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;