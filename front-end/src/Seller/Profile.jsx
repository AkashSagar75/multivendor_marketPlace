import React from 'react'
import '../aaset/Seller_CSS/Profile.css'
import { useState } from 'react'
import { useEffect } from 'react';
 import { getseller , getSellerProfile } from '../API/ApiServices';
 
export default function Profile() {
   const [sellerData, setSellerData] = useState([]);
    const [infoData , setInfoData] = useState(false)
     const [stroreData, setStoreData] = useState(false)
    
    useEffect(()=>{
        const getdata = async()=>{
           const user_id = sessionStorage.getItem('user_id');
      if (!user_id) {
        console.error("User ID not found in sessionStorage");
        return;
      }
          
            try {
                
               const res =  await getSellerProfile(user_id);
                console.log("get seller profile Data", res.data)
                 setSellerData(res.data)
              } catch (error) {
               console.log(error)
            }
           
        }
          getdata()
    }, [])
  return (
    <>
    <div className="profile_seller">
      <div className="image_part">
        <img src= '' alt=''/>
      </div>
       <div className="profile_side">
        <div className="top_part">
          <h1>neelem</h1>
        </div>
        <div className="bottom">
          <div className="address">
            <p>Lorem ipsum dolor sit.</p>
          </div>
           <div className="pho_de">
            <p>89585890</p>
           </div>
        </div>
       </div>
    </div>
 
 <div className="seller_info_container">
  <div className="seller_info">
    <h2>Seller Information</h2>

    <div className="info_group">
      <label>User Name:</label>
      <p>John Doe</p> {/* Replace with dynamic value if needed */}
    </div>

    <div className="info_group">
      <label>Store Name:</label>
      <p>Doe's Electronics</p> {/* Replace with dynamic value if needed */}
    </div>

    <div className="info_group">
      <label>Seller Address:</label>
      <p>123 Main Street, Springfield</p> {/* Replace with dynamic value if needed */}
    </div>

    <div className="btn">
      <button onClick = {()=> setInfoData(true)}> Edit</button> {/* Optional: Use this to go back to form mode */}
    </div>
  </div>
</div>
{infoData && (
  <>
  <div className="seller_form_containerr">
      <button onClick={() => setInfoData(false)}>
      hide
     </button>
      <form className="seller_formr">
        <h2>Seller Information</h2>
        <div className="form_groupr">
          <label htmlFor="storeNamer">User Name</label>
          <input type="text" id="storeNamer" placeholder="Enter your store name" required />
        </div>
        <div className="form_groupr">
          <label htmlFor="storeNamer">Store Name</label>
          <input type="text" id="storeName" placeholder="Enter your store name" required />
        </div>

        <div className="form_groupr">
          <label htmlFor="address">Seller Address</label>
          <textarea id="address" placeholder="Enter store/seller address" rows="4" required></textarea>
        </div>
      <div className="btn">
        <button>Save</button>
        <button>Next</button>
      </div>
        
        
      </form>
    </div>
  </>
 )}
  <div className="seller_store_containerr">
     <div className="seller_info">
  <h2>Seller Store Information</h2>
  <div className="seller_store_info">
    <div className="info_group">
      <label>Store Owner Name:</label>
      <p>John Doe</p> {/* Replace with dynamic data */}
    </div>

    <div className="info_group">
      <label>Store Name:</label>
      <p>Doe's Electronics</p>
    </div>

    <div className="info_group">
      <label>GST Number:</label>
      <p>27AAECS1234F1Z5</p>
    </div>

    <div className="info_group">
      <label>Store Address:</label>
      <p>123 Market Road, Mumbai, Maharashtra</p>
    </div>

    <div className="btn_group">
      <button onClick={()=> setStoreData(true)}>Edit</button> {/* Optional: Switch to form edit mode */}
    </div>
  </div>
  </div>
</div>
  
 {stroreData && (
  <>
  <div className="seller_form_containerr">
      <button onClick={() => setStoreData(false)}>
      hide
     </button>
       <h2>Seller Store Information</h2>
      <form className="seller_store_formr">
        <div className="form_group">
          <label htmlFor="storeName">Store Owner Name</label>
          <input type="text" id="storeName" placeholder="Enter your store name" required />
        </div>


        <div className="form_group">
          <label htmlFor="storeName">Store Name</label>
          <input type="text" id="storeName" placeholder="Enter your store name" required />
        </div>

        <div className="form_group">
          <label htmlFor="gstNumber">GST Number</label>
          <input type="text" id="gstNumber" placeholder="Enter GST number" required />
        </div>

        <div className="form_group">
          <label htmlFor="address">Store Address</label>
          <textarea id="address" placeholder="Enter full store address" rows="4" required></textarea>
        </div>

        <div className="btn_group">
          <button type="submit">Back</button>
          <button type="submit">Save</button>
          <button type="submit">Next</button>

        </div>

      </form>
     </div>
  </>
 )}
 

<div className="seller_bank_containerr">
   <div className="seller_info">
  <h2>Bank Account Details</h2>
  <div className="seller_bank_info">
    <div className="info_group">
      <label>Account Holder Name:</label>
      <p>John Doe</p>
    </div>

    <div className="info_group">
      <label>Bank Name:</label>
      <p>State Bank of India</p>
    </div>

    <div className="info_group">
      <label>Account Number:</label>
      <p>123456789012</p>
    </div>

    <div className="info_group">
      <label>IFSC Code:</label>
      <p>SBIN0001234</p>
    </div>

    <div className="btn_group">
      <button>Edit</button>     
    </div>
  </div>
  </div>
</div> 

  

     {/* <div className="seller_store_container">
      <h2>Seller Store Information</h2>
      <form className="seller_store_form">
        <div className="form_group">
          <label htmlFor="storeName">Store Owner Name</label>
          <input type="text" id="storeName" placeholder="Enter your store name" required />
        </div>


        <div className="form_group">
          <label htmlFor="storeName">Store Name</label>
          <input type="text" id="storeName" placeholder="Enter your store name" required />
        </div>

        <div className="form_group">
          <label htmlFor="gstNumber">GST Number</label>
          <input type="text" id="gstNumber" placeholder="Enter GST number" required />
        </div>

        <div className="form_group">
          <label htmlFor="address">Store Address</label>
          <textarea id="address" placeholder="Enter full store address" rows="4" required></textarea>
        </div>

        <div className="btn_group">
          <button type="submit">Back</button>
          <button type="submit">Save</button>
          <button type="submit">Next</button>

        </div>

      </form>
    </div>
     <div className="seller_bank_container">
      <h2>Bank Account Details</h2>
      <form className="seller_bank_form">

        <div className="form_group">
          <label htmlFor="holderName">Account Holder Name</label>
          <input
            type="text"
            id="holderName"
            placeholder="Enter account holder name"
            required
          />
        </div>

        <div className="form_group">
          <label htmlFor="bankName">Bank Name</label>
          <input
            type="text"
            id="bankName"
            placeholder="Enter bank name"
            required
          />
        </div>

        <div className="form_group">
          <label htmlFor="accountNumber">Account Number</label>
          <input
            type="text"
            id="accountNumber"
            placeholder="Enter account number"
            required
          />
        </div>

        <div className="form_group">
          <label htmlFor="ifsc">IFSC Code</label>
          <input
            type="text"
            id="ifsc"
            placeholder="Enter IFSC code"
            required
          />
        </div>

        <div className="btn_group">
          <button type="submit">Save</button>
        </div>
      </form>
    </div> */}

    </>

  )
}
