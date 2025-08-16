 import React, { useContext, useEffect, useState } from 'react';
import { ProductContext } from '../Context/ProductContext';
import { CartContext } from '../Context/CartContext';
import { FaHeart, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../aaset/CSS/Shop.css';

export default function Shop() {
  const navigate = useNavigate();
  const { filteredProducts } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);

  const [searchData, setSearchData] = useState([]);
  const [query, setQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;
 
   

  
  useEffect(() => {
    const fetchData = async () => {
      if (query.trim() === '') {
        setSearchData([]);
        return;
      }
      try {
        const res = await axios.get('http://localhost:8085/productapi/autosearch', {
          params: { q: query },
        });
        setSearchData(res.data);
      } catch (error) {
        console.error('Error fetching search results:', error);
      }
    };

    const debounce = setTimeout(fetchData, 300);
    return () => clearTimeout(debounce);
  }, [query]);
   

  // const handlecart = async (product) => {
  //   const user_id = sessionStorage.getItem('user_id');
  //   addToCart(product);

  //   if (!user_id) {
  //     alert('Please login to add items to the cart');
  //     navigate('/UserLogin');
  //     return;
  //   }

  //   try {
  //     const response = await axios.post('http://localhost:8085/productapi/addCart', {
  //       user_id: parseInt(user_id),
  //       product_id: product.product_id,
  //       quantity: 1,
  //       product_name: product.name,
  //       product_description: product.description,
  //       product_price: product.price,
  //       product_image: product.image_url,
  //     });
  //     alert(response.data.message || 'Item added to cart!');
  //   } catch (error) {
  //     console.error('Error adding to cart:', error);
  //     alert('Something went wrong. Try again.');
  //   }
  // };

  // Choose products to display: searchData (from search) or filteredProducts
  const productsToDisplay = searchData.length > 0
    ? searchData
    : filteredProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = productsToDisplay.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(productsToDisplay.length / productsPerPage);

  const Pagination = () => (
    <div className="pagination " 
    style={{
  display: 'flex',
  flexDirection: 'colom',  
  justifyContent: 'center', // या 'flex-start', 'flex-end', 'space-between', 'space-around', 'space-evenly'
  alignItems: 'center',      
  gap: '10px',              
  flexWrap: 'wrap'          
}}
    
    >
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
         <button
  key={page}
  onClick={() => setCurrentPage(page)}
  style={{
    margin: '4px',
    padding: '8px 16px',
    border: '1px solid #007bff',
    borderRadius: '4px',
    backgroundColor: page === currentPage ? '#007bff' : 'white',
    color: page === currentPage ? 'white' : '#007bff',
    cursor: 'pointer',
    fontWeight: '500'
  }}
>
  {page}
</button>
      ))}
    </div>
  );

  return (
    <div className="container">

      {/* Search Bar */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setQuery(e.target.value);
            setCurrentPage(1);
          }}
        />
        <button className="search-button">Search</button>
      </div>

      {/* Product Cards */}
      <div className="product ">
      <div className="" 
        style={{
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap'
  }}>
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <div className="card" key={product.product_id}>
              <img
                src={product.image || 'https://via.placeholder.com/150'}
                alt={product.name}
              />
              <div className="card-body">
                <h5>{product.name}</h5>
                <p>{product.description}</p>
                <p><strong>₹{product.price}
                </strong></p>
              </div>
              <div className="popup-box">
                <button className="popup-btn" onClick={() => navigate(`/viewproduct/${product.product_id}`)}>
                  <FaHeart />
                </button>
                <button className="popup-btn" onClick={() => {
  const user_id = sessionStorage.getItem('user_id');
  if (!user_id) {
    alert("Please login to add items to cart");
    navigate('/UserLogin');
    return;
  }

  addToCart(product ,user_id);
}}>
                  <FaShoppingCart />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && <Pagination />}
      </div>
    </div>
  );
}
