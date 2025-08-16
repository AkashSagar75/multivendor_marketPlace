 import axios from "axios";

  import React, {createContext, useState, useEffect} from "react";
  export const CartContext = createContext();

   export const CartProvider  = ({children})=>{
    const [cartItem, setCartItem] = useState([]);
     const [cartCount, setCartCount] = useState(0);


     const addToCart = async (product ,user_id) => {
      console.log("user id", user_id)
      console.log("Product:", product);

  const token = sessionStorage.getItem("token");
  

  if (!token) {
    alert("Please login to add items to cart");
    return;
  }

   console.log("mkc",typeof(cartItem) )
    
  if (!Array.isArray(cartItem)) {
    console.warn("cartItem is corrupted! Resetting...");
    setCartItem([]);
    return;
  }

  const existing = cartItem.find((item) => item.product_id === product.product_id);
  let updatecart;

  if (existing) {
    updatecart = cartItem.map((item) =>
      item.product_id === product.product_id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    updatecart = [...cartItem, { ...product, quantity: 1 }];
  }

  setCartItem(updatecart); 
  setCartCount(updatecart.length); 

  try { 
    
    await axios.post(
      "http://localhost:8085/productapi/addCart/",
      {
        user_id: product.user_id, 
        product_id: product.product_id,
        quantity: 1,
        product_name: product.product_name,
        product_description: product.product_description,
        product_price: product.product_price,
        product_image: product.product_image || "image"
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    
    console.log("Item added to cart on backend.");
    alert("Item added to cart on in bucket")
     
  } catch (error) {
    console.error("Backend cart error:", error.response?.data || error.message);
  }
};

     const clearCart = () => {
      setCartItem([]);
      setCartCount(0);
      localStorage.removeItem("cart");
    };
  
    const removeFromCart = (id) => {
      const updatedCart = cartItem.filter((item) => item.id !== id);
      setCartItem(updatedCart);
      setCartCount(updatedCart.length);
    };
  
    const getTotal = () => {
      return cartItem.reduce((total, item) => total + item.price * item.quantity, 0);
    };
  
    return (
      <CartContext.Provider
        value={{
          cartItems: cartItem,
          cartCount,
          addToCart,
          clearCart,
          removeFromCart,
          getTotal,
        }}
      >
        {children}
      </CartContext.Provider>
    );

   }