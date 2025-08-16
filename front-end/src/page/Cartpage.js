 import axios from 'axios';
import React ,{useEffect, useState}from 'react'
 import { getCart ,deleteProductCart} from '../API/ApiServices';
  import '../aaset/CSS/Cart.css'
 
 export default function Cartpage() {

   const token = sessionStorage.getItem('token')
    const [delData ,setDelData]  = useState([])
  const [cartItems, setCartItems] = useState([]);
  const user_id = sessionStorage.getItem('user_id')
  console.log('User ID:', user_id);
  useEffect(()=>{
     const fetchCart =async ()=>{
       try {
        
         const  res = await getCart(user_id)
          console.log("products data", res.data)
          setCartItems(res.data);

       } catch (error) {
         console.error(error)
       }
     }
      fetchCart()
  },[])
 
   const handleDeleteProduct = async (product_id)=> {
    try {
      await deleteProductCart(product_id);

      setCartItems((cart)=>
         cart.filter((item)=> item.product_id !== product_id)
       
       )
       alert('Product removed from cart!')
      }
    
     catch(error) {
      alert('Failed to delete item from cart.');
    }
     
   }
   
    
   return (
     <>
     {token ? 
     (<>
    <div className='container'>
       <div className='cartt'>
       <div className='Cart-box'>
        <div className='top'>
          <h1> Shopping  Cart </h1>
          <p>Price</p>
        </div>
         {!cartItems || cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            cartItems.map((item, index) => (
              <div className="cart-item" key={index}>
                <img
                  src={item.image}
                  alt={item.name}
                />
                <div className="item-details">
                  <h3>{item.product_description}</h3>
                  <h3>{item.product_name}</h3>
                  
                  
                  <div className='buttons'>
                    <h4>-</h4>
                    <p> {item.quantity}</p>
                    <h4>+</h4>
                    <p onClick={()=> handleDeleteProduct(item.product_id)}>Delete</p>
                  </div>
                </div>
                <h1>{item.product_price}</h1>
              </div>
            ))
          )}
        </div>
        <div className='pay_part'>
          <p>Part of your order qualifies for FREE Delivery. Choose FREE Delivery option at checkout.</p>
        </div>
          </div>

       </div>
    
     </>):
     (<>
      <h1>Please login </h1>
     </>)}
     
     </>
   )
 }
 