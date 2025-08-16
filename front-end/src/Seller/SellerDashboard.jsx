import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { GiTempleGate } from "react-icons/gi";
import '../aaset/Seller_CSS/SellerDashboard.css';
import { FaChevronRight } from "react-icons/fa";
import { PiLightbulbDuotone } from "react-icons/pi";
import { FaBars, FaTimes, FaHome, FaShoppingBag } from 'react-icons/fa';
import { SiSimpleanalytics } from "react-icons/si";

export default function SellerDashboard({ isOpen, setIsOpen }) {
  const [openDropdown, setOpenDropdown] = useState(null); // string value: 'item' | 'orders' | null
  const navigate = useNavigate();

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const handleDropdownToggle = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  return (
    <div className={`drawer ${isOpen ? 'open' : 'collapsed'}`}>
      <div className="drawer-header">
        {isOpen ? <h2>MyStore</h2> : <FaBars className="menu-icon" onClick={toggleDrawer} />}
        {isOpen && <FaTimes className="close-icon" onClick={toggleDrawer} />}
      </div>

      <ul className="drawer-menu">

        {/* Home */}
        <li onClick={() => navigate('/SellerHome')}>
          <FaHome />
          {isOpen && <span>Home</span>}
        </li>

        {/* Item Dropdown */}
        <li className="dropdown-item" onClick={() => handleDropdownToggle('item')}>
          <div className="dropdown-header">
            <GiTempleGate />
            {isOpen && (
              <>
                <span>Item</span>
                <FaChevronRight className={`chevron ${openDropdown === 'item' ? 'rotate' : ''}`} />
              </>
            )}
          </div>

          <ul className={`submenu ${openDropdown === 'item' ? 'open' : ''}`}>
            <li onClick={() => navigate('/Addproduct')}>Add Product</li>
            <li onClick={() => navigate('/Product')}>Product</li>
            <li onClick={() => navigate('/Product')}>Products</li>
          </ul>
        </li>

        {/* Simple Link */}
        <li onClick={() => navigate('/Product')}>
          <FaShoppingBag />
          {isOpen && <span>Products</span>}
        </li>

        {/* Orders Dropdown */}
        <li className="dropdown-item" onClick={() => handleDropdownToggle('orders')}>
          <div className="dropdown-header">
            <PiLightbulbDuotone />
            {isOpen && (
              <>
                <span>Orders</span>
                <FaChevronRight className={`chevron ${openDropdown === 'orders' ? 'rotate' : ''}`} />
              </>
            )}
          </div>
          <ul className={`submenu ${openDropdown === 'orders' ? 'open' : ''}`}>
            <li onClick={() => navigate('/Orders')}>All Orders</li>         
            <li onClick={() => navigate('/Return')}>Return</li>
            <li onClick={() => navigate('/Refund')}>Refund</li>
          </ul>
        </li>
        <li> 
          <SiSimpleanalytics />
          {isOpen && <snap>Analytics</snap>}
          
          </li>
          <li className="dropdown-item" onClick={() => handleDropdownToggle('setting')}>
          <div className="dropdown-header">
            <PiLightbulbDuotone />
            {isOpen && (
              <>
                <span>Profile</span>
                <FaChevronRight className={`chevron ${openDropdown === 'setting' ? 'rotate' : ''}`} />
              </>
            )}
          </div>
          <ul className={`submenu ${openDropdown === 'setting' ? 'open' : ''}`}>
            <li onClick={() => navigate('/Profile')}>Profile</li>         
            <li onClick={() => navigate('/InvoiceList')}>Invoice List</li>
            <li onClick={() => navigate('/Invoice')}>Invoice</li>
            <li onClick={()=> navigate('/payment')}>Payment</li>
          </ul>
        </li>

      </ul>
    </div>
  );
}
