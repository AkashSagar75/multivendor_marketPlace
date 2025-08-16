import React, { useState ,useContext} from 'react';
import { useNavigate } from 'react-router-dom';
import { CiMail } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { FcManager } from "react-icons/fc";
import { IoMdNotifications } from "react-icons/io";
import { FcBusinessman } from "react-icons/fc";
import { MdDarkMode } from "react-icons/md";
 
 import axios from 'axios';
import { getCurrentUser } from '../utils/auth';
import { CartContext} from '../Context/CartContext';
import { IoBagOutline } from "react-icons/io5";
import { FaHeart, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import '../aaset/Seller_CSS/Sellernavber.css';

export default function Sellernavber() {
  const [menuOpen, setMenuOpen] = useState(false);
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
        <div className="sellernavbar">
           <div className="search_part">
           <input
            type="text"
             placeholder="Search..."
          />
           </div>
           <div className="Sellers_links">
           
           <ul>
            <li><IoBagOutline /> </li>
            <li><MdDarkMode /></li>
            <li><IoMdNotifications /></li>
            <li

            
                    className="dropdown-wrapper"
                    onMouseEnter={() => setShowDropdown(true)}  // Show dropdown on hover
                    onMouseLeave={() => setShowDropdown(false)} // Hide dropdown when hover ends
                  >
                    <a
                      href="#"
                      className="login-link"
                      onClick={(e) => e.preventDefault()} // Prevent link's default action
                    >
                      <FcBusinessman /> hi {currentUser?.full_name || 'Login'}
                    </a>
        
                    {/* Dropdown Menu */}
                    <div className={`dropdown-menu ${showDropdown ? 'show' : ''}`}>
                      {currentUser &&(
                        <>
                          <button onClick={() => navigate('/profile')}>Profile</button>
                          <button onClick={handleLogout}>Logout</button>
                        </>
                      )  }
                    </div>
                   
            
            
            </li>
            </ul>
           


           
           

           </div>


        </div>




         

      
    </>
  );
}
