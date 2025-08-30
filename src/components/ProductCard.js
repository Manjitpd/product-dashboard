import React from 'react';
import '../styles/ProductCard.css';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const renderRating = (rate) => {
    const stars = [];
    const fullStars = Math.floor(rate);
    const hasHalfStar = rate % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<i key={i} className="fas fa-star"></i>);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<i key={i} className="fas fa-star-half-alt"></i>);
      } else {
        stars.push(<i key={i} className="far fa-star"></i>);
      }
    }

    return stars;
  };

  // Safely get rating with defaults
  const rating = product.rating || { rate: 0, count: 0 };
  
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">
          {product.title.length > 50 
            ? product.title.substring(0, 50) + '...' 
            : product.title
          }
        </h3>
        <p className="product-category">{product.category}</p>
        <div className="product-rating">
          {renderRating(rating.rate)}
          <span>({rating.count})</span>
        </div>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <div className="product-actions">
          <button className="btn btn-edit" onClick={() => onEdit(product)}>
            <i className="fas fa-edit"></i> Edit
          </button>
          <button className="btn btn-delete" onClick={() => onDelete(product.id)}>
            <i className="fas fa-trash"></i> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;