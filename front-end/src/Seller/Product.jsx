import React , {useEffect, useState} from 'react'
import Sellernavber from './Sellernavber'
 import  '../aaset/Seller_CSS/Product.css'
 import { BiDotsVerticalRounded } from "react-icons/bi";
  
 import { getproductbysellerInactive } from '../API/ApiServices';

export default function Product() {
   const [showbutton, setShowButton] = useState(false)
    const [prodData, setProdData] = useState([])
    
   useEffect(()=>{

     const  fetchData = async ()=>{
       const user_id = sessionStorage.getItem("user_id")
       try {
        const res =  await getproductbysellerInactive(user_id);
         console.log("get product", res.data)
         setProdData(res.data.data);

       } catch (error) {
         console.error(error)
        
       }
     }
    fetchData()
   },[])
  return (
    <>

    <div className="product_filter">
        <div className="search_part">
            <input type='search' placeholder='Search here'/>
        </div>
         <div className="fillter_part">
            <h2>All</h2>
            <h2>Active</h2>
            <h2>Inactive</h2>
            <h2>Pending</h2>
            <h2>Sold</h2>
             <button>Add Product</button>
         </div>
    </div>
     <div className="product_listing">
        <table>
            <thead>
                <tr>
                    <th> Product</th>
                   <th>Category</th>
                    <th>QTY</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Published on</th>
                    <th>Action</th>
                </tr>
            </thead>
             <tbody>
                  {prodData.map((item) => (
                      
          <tr key={item.id}
          >
            <td>
                <img src="" alt={item.name}/>
            <p></p>{item.name}</td>
            <td>{item.category}</td>
            <td>{item.stock}</td>
            <td>₹{item.price}</td>
            <td>{item.status}</td>
            <th>{new Date(item.created_at).toISOString().split('T')[0]}</th>
            <td>
               <BiDotsVerticalRounded onClick= {()=> setShowButton(!showbutton)}/>

            </td>
          </tr>
        ))}
      
                </tbody>
            </table>
     </div>
     {!showbutton && (
      <h1>show </h1>
     )}
    </>
  )
}
