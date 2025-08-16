import React from 'react'
import '../aaset/Seller_CSS/Payment.css';
import {useNavigate } from 'react-router-dom';
export default function Payments() {
     const navigate = useNavigate();
  return (
    <>
   <div className="payment_card">
    <div className="card carddd">
        <div>
            <p>Payment to Date</p>
        <h1>$000</h1>
        <p>Last Payment</p>
        </div>
        <button>View Details</button>
    </div>
    <div className="card carddd">
        <div>
         <p> Total Outstanding Payment</p>
        <h1>$00</h1>
        <p>Next Payment 00</p>
        </div>

      
      <button onClick={()=> navigate('/OutStandingPayment')}>View Details</button>
    </div>
   </div>

    </>
  )
}
