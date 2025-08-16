import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    axios.get('http://localhost:8085/productapi/getproducts')
      .then(res => {
        setProduct(res.data);
        setFilteredProducts(res.data);
      })
      .catch(err => {
        console.log("Error fetching data");
      });
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    if (category === 'All') {
      setFilteredProducts(product);
    } else {
      const filtered = product.filter((item) => item.category === category);
      setFilteredProducts(filtered);
    }
  };

  return (
    <ProductContext.Provider value={{
      product,
      filteredProducts,
      selectedCategory,
      handleCategoryChange
    }}>
      {children}
    </ProductContext.Provider>
  );
};
