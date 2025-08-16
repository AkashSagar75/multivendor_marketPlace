import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { useContext } from 'react';
import { CiMail } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FcManager } from "react-icons/fc";
import { FaHeart } from "react-icons/fa";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { getCurrentUser } from '../utils/auth';
import { CartContext} from '../Context/CartContext';
import UserLogin from './UserLogin';
import CartPage from '../page/Cartpage';

import '../aaset/CSS/Navbar.css';
import axios from 'axios';


function Navbar() {
  const navigate = useNavigate();

  const [showDropdown, setShowDropdown] = useState(false);
  const { cartCount, clearCart,total } = useContext(CartContext); 

  
  const handleLogout = async() => {
    try{
      const response = await axios.post('http://localhost:8085/user/UserLogout');

      if(response.status===200)
      {
         sessionStorage.removeItem('token');
         sessionStorage.removeItem('user_id');
         clearCart();
         alert("Logged out successfully")
          navigate('/UserLogin');

      }
    }
    catch(error){
    console.error('Logout Error:', error);
    alert('Logout failed');
    }
  }
    
  const currentUser = getCurrentUser();

if (currentUser) {
  console.log('User ID:', currentUser?.user_id);
  console.log('User Name:', currentUser?.full_name);
  console.log('Email:', currentUser?.email);
} else {
  console.log('No user logged in');
}
   

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu =()=>{
     
    setIsOpen(!isOpen);
  }

  return (
    <>
      <div className="header-wrapper">
      <div className="left-content">
        <div className="message-mail">
          <h1><CiMail /> hello@colorlib.com</h1>
          <span className="divider">|</span>
          <span className="shipping-text">Free Shipping for all Order of $99</span>
        </div>
      </div>

      <div className="right-content">
        <div className="social-icon">
          <FaFacebookF />
          <FaTwitter />
          <FaLinkedinIn />
        </div>
        <div
            className="dropdown-wrapper"
            onMouseEnter={() => setShowDropdown(true)}  // Show dropdown on hover
            onMouseLeave={() => setShowDropdown(false)} // Hide dropdown when hover ends
          >
            <a
              href="#"
              className="login-link"
              onClick={(e) => e.preventDefault()} // Prevent link's default action
            >
              <FcManager /> hi {currentUser?.full_name || 'Login'}
            </a>

            {/* Dropdown Menu */}
            <div className={`dropdown-menu ${showDropdown ? 'show' : ''}`}>
              {currentUser ? (
                <>
                  <button onClick={() => navigate('/profile')}>Profile</button>
                  <button onClick={handleLogout}>Logout</button>
                </>
              ) : (
                <><button onClick={() => navigate('/UserLogin')}>As User Login </button>
                <button >As Seller Login</button></>
                
              )}
            </div>
          </div>
      </div>
      
             

            
          
        </div>

        <div className="middle_navbar">
          <div className='Logo_N'>
            <h1>My<sub>Sagr's</sub>Store</h1>
          </div>
          <div className='call'>
            <p>call Us:</p>
            <h2> +91 7500669157</h2>
          </div>
          <div className='days'>
            <p>Monday - Saturday</p>
            <h2>6:00 am - 10:00 pm</h2>
          </div>
          <div className='Address'>
            <p>Adress: Sector 51 , Noida, UP</p>
            <h2>Dehli NCR</h2>
          </div>
        </div>
  
     
    <nav className='navbar'>
      <div className="log"><sup>My</sup><sub>Store</sub></div>
      <div className={`nav-links ${isOpen ? "active" : ""}`}>
      <a href="#" onClick={()=> navigate('/')}>Home</a>
        <a href="#" onClick={()=> navigate('/Shop')}>Shop</a>
        <a href="#">Pages</a>
        <a href="#">Contact Us</a>
      </div>
      <div className="hamburger" onClick={toggleMenu}>
      {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <div className="notification-icon">
      <FaHeart />
            <FaShoppingCart onClick={()=> navigate('/Cartpage')}/> 
          {cartCount > 0 && (
            <sup className="cart-badge">{cartCount}</sup>
          )}
           
      
      </div>
      
      
    </nav>
    </>
  );
}

export default Navbar;
