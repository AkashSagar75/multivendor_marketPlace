import React, { use, useEffect, useState } from 'react'
import Craousel from './Craousel'

import '../aaset/CSS/Home.css'
import axios from 'axios';
import Sellernavber from '../Seller/Sellernavber';
import CircularCardSlider from './CircularCardSlider';
import { allProduct, getProductCategory } from '../API/ApiServices';

export default function Home() {
  const [product, setproduct] = useState([]);
   const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

  
  useEffect(() => {
    getProductCategory("electronics").then((data) => {
      setProducts(data);
      const uniqueCategories = [...new Set(data.map(item => item.category))];
      setCategories(uniqueCategories);
    });
  }, []);

  // Handle Category Click
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    getProductCategory(category).then((data) => {
      setProducts(data);
    });
  };
  console.log("Selected Category:", selectedCategory);
console.log("Products:", products);

  

  useEffect(() => {
    const showProduct = async () => {

      try {
        const res = await allProduct();
        setproduct(res.data);
        console.lpg("data kjhchjdhkj", setproduct)

      } catch (error) {
        console.log(" kjfjhbjkv error fatcing data")

      }
    }
    showProduct()
  }, [])

  return (
    <>


      <div className="container">
        <div class="home-content bg-white flex items-center justify-center min-h-screen">
          <div class="text-box text-center">
            <h3 class="text-yellow-500 text-lg font-semibold">FRUIT FRESH</h3>
            <h1 class="text-4xl md:text-5xl font-bold text-gray-800 my-2">Vegetable 100% Organic</h1>
            <p class="text-lg text-gray-600 mb-4">Free Pickup and Delivery Available</p>
            <button class="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300">
              Shop now
            </button>
          </div>
        </div>

        <Craousel />


        <CircularCardSlider />
         <div className="home-page">

  {/* Categories in a horizontal row */}
  <div className="home-page">
  <div className="category-row">
    {[...new Set(product.map(item => item.category))].map((category, index) => (
      
       
      <div key={index} className="category-item" onClick={() => handleCategoryClick(category)}>
        <li>{category}</li>
        
      </div>
    ))}
  </div>
</div>

  {/* Products grid */}
   <div className="productlists">
  {products.map((item) => (
    <div className="product_card" key={item.id}>
      <img src={`http://localhost:8085/${item.imege}`} alt={item.name} />
      <div className="product_body">
        <h2>{item.name}</h2>
        <p>{item.description}</p>
        <p>{item.weight}</p>
        <h2>$ {item.price}</h2>
        <p>
          {item.stock > 0 ? (
            <span style={{ color: 'green' }}>In Stock</span>
          ) : (
            <span style={{ color: 'red' }}>Out of Stock</span>
          )}
        </p>
      </div>
    </div>
  ))}
</div>

</div>




      </div>
    </>
  )
}
