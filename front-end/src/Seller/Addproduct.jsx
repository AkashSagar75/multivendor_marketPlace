import React, { useState } from 'react';
import '../aaset/Seller_CSS/Addproduct.css';
import Sellernavber from './Sellernavber';
import axios from 'axios';

export default function Addproduct() {
   const user_id = sessionStorage.getItem('user_id')
   
    
   const categories = [
  
  "Grocery",
  "Kitchen",
  "Fruits",
  "Vegetables",
  "Dairy & Bakery",
  "Beverages",
  "Meat & Seafood",
  "Frozen Foods",
  "Cooking Essentials",
  "Spices & Masalas",
  "Rice & Atta",
  "Oils & Ghee",
  "Packaged Foods",
  "Chocolates & Sweets",
  "Breakfast & Dairy",
  "Canned & Imported Foods",
  "Organic & Healthy",

];

 const kg = [
  "500gm",
  "1kg",
  "2kg",
   "5kg",
   "10kg",
   "1 Dozen",
   "2 Dozen",
   "5 Dozen",
   "1 Piece",
   "2 Pieces",
   "5 Pieces",
   "10 Pieces"
   ]
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    discount: '',
    weight: '',
    category: '',
    status:'inactive', 
    
    user_id:user_id,
  });

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWeightChange = (e) => {
    setFormData((prev) => ({ ...prev, weight: e.target.value }));
  };

   const handleImageChange = (e) => {
  const files = Array.from(e.target.files);
  const updatedImages = [...images, ...files].slice(0, 5); // Limit to 5 images

  setImages(updatedImages);

  const previewUrls = updatedImages.map((file) => URL.createObjectURL(file));
  setImagePreviews(previewUrls);
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    images.forEach((img) => data.append('images', img));

    try {
      const res = await axios.post('http://localhost:8085/productapi/addproduct', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert(res.data.message);
    } catch (error) {
      console.error(error);
      alert('Error uploading product');
    }
  };

  return (
    <>
    
      <div className="container">
        <form className="add-product-form" onSubmit={handleSubmit} encType="multipart/form-data">
          <h1>Add Product</h1>
            <div className="form-button">
            <button type="button">Save Draft</button>
            <button type="submit">Add Product</button>
          </div>
          <div className="form-continer">
            <div className="product-details">
              <h3>General Information</h3>

              <label>Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="Enter the product name"
                onChange={handleInputChange}
                required
              />

              <label>Product Description</label>
              <textarea
                rows="4"
                name="description"
                value={formData.description}
                placeholder="Describe the product"
                onChange={handleInputChange}
                required
              />

              <div className="radio-group">
                 {/* {kg.map((item) => (
  <label key={item.id} style={{ marginRight: '10px' }}>
    <input
      type="radio"
      name="weight"
      value={item.weight}        
      checked={formData.weight === item.we}
      onChange={handleInputChange} 
    />
    {item}   
  </label>
))} */} 
     <select  
      name='weight'
      id='weigth'
      value={formData.weight}
      onChange={handleWeightChange}

     >
      {kg.map((kg)=>(
        <option key={kg.id} value={kg}>{kg}</option>
      ))
         
      }

     </select>

              </div>

              <div className="pricing-stock-section">
                <h3>Pricing and Stock</h3>
                <div className="form-group">
                  <label htmlFor="basePrice">Base Price</label>
                  <input
                    type="number"
                    id="basePrice"
                    name="price"
                    value={formData.price}
                    placeholder="Enter price"
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="stock">Stock</label>
                  <input
                    type="number"
                    id="stock"
                    name="stock"
                     value={formData.stock}
                    placeholder="Enter stock quantity"
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="discount">Discount</label>
                  <input
                    type="text"
                    id="discount"
                    name="discount"
                    value={formData.discount}
                    placeholder="Enter discount info"
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <div className="section product-img">
              <h3>Upload Images</h3>
              <div className="imageupload">
                {[...Array(5)].map((_, i) => (
                  <div className="file-upload" key={i}>
                    <label htmlFor={`file${i + 1}`}>Upload {i + 1}</label>
                    <input
                      type="file"
                      id={`file${i + 1}`}
                      accept="image/*"
                      name='images'
                      
                      onChange={handleImageChange}
                    />
                      {imagePreviews[i] && (
    <img
      src={imagePreviews[i]}
      alt={`Preview ${i + 1}`}
      className="image-preview"
    />
  )}
                  </div>
                ))}
              </div>

              <h3>Category</h3>
              <select 
              name="category" 
               value={formData.category}
              onChange={handleInputChange}
              required>
                <option value="">Choose a category</option>
                {categories.map((cat)=>(
                  <option key={cat.id} value={cat}>
                    {cat}
                  </option>
                ))}
                
              </select>
            </div>
          </div>
          
        </form>
      </div>
    </>
  );
}
