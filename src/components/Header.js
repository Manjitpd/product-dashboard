import React from 'react';
import '../styles/Header.css';

const Header = ({ onAddProduct }) => {
  return (
    <header>
      <div className="header-content">
        <h1>Product Management Dashboard</h1>
        <button className="btn btn-primary" onClick={onAddProduct}>
          <i className="fas fa-plus"></i> Add New Product
        </button>
      </div>
    </header>
  );
};

export default Header;