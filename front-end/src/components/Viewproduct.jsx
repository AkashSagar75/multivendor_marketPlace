import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TbTruckDelivery } from "react-icons/tb";
import { RiMoneyRupeeCircleLine } from "react-icons/ri";
import { GiReturnArrow } from "react-icons/gi";
import { useParams } from 'react-router-dom';
import "../aaset/CSS/Viewproduct.css";
import { SlLocationPin } from "react-icons/sl";

const ViewProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios.get(`http://localhost:8085/productapi/getproductsbyproductid/${id}`)
      .then(res => {
        setProduct(res.data[0]);
      })
      .catch(err => {
        console.log("Error fetching data", err);
      });
  }, [id]);

  const handleChange = (e) => {
    const value = parseInt(e.target.value);
    setQuantity(value);
  };

  return (
    <>
      <div className="container">
        <div className="image">
          <img src={product.image_url} alt={product.name} />
        </div>

        <div className="product_details">
          <h2>{product.description}</h2>
          <p>{product.name}</p>
          <p>₹ {product.price}</p>
          <p>Inclusive of all taxes</p>
          <div className="delivery_icon">
            <TbTruckDelivery />
            <RiMoneyRupeeCircleLine />
            <GiReturnArrow />
          </div>
        </div>

        <div className="side_details_product">
          <h3>₹ {product.price}</h3>
          <SlLocationPin /> <input type='text' placeholder='Delivery Address'/>
          <p>In stock</p>

          <label htmlFor="quantity">Quantity:</label>
          <select id="quantity" value={quantity} onChange={handleChange}>
            {[...Array(10).keys()].map(num => (
              <option key={num + 1} value={num + 1}>
                {num + 1}
              </option>
            ))}
          </select>
          <button>Add to Cart</button>
          <button>Buy Now</button>

          
        </div>
      </div>
    </>
  );
};

export default ViewProduct;
