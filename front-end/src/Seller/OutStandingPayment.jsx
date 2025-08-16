import React, { useState } from 'react'
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from 'react-router-dom';


export default function OutStandingPayment() {
     const [showDiv, setShowDiv] = useState(false)
     const navigate = useNavigate();
    const demiData = [
        {id:1, title:"Total Net Order Amount",value: 4223.59},
        {id:2, title:"Total Net Ads Cost",value: 0.59},
        {id:3, title:"Referrals", value: 0.0},
        {id:4, title:"Total  Amount",value: 4224.59}
    ]
     const showDivfunction = ()=>{
         setShowDiv(!showDiv)
     }
  return (
    <>

      <div className="outstanding-container">
      <h1 className="title"> <IoIosArrowBack  onClick={()=>navigate('/payment')}/> Total Outstanding Payments</h1>
      <div className="cards-wrapper">
        {demiData.map((item) => (
          <div className="payment-card" key={item.id}>
            <p className="card-title">{item.title}</p>
            <h2 className="card-value">{item.value}</h2>
          </div>
        ))}
      </div>
    </div>
      <div className="table-container">
  <table className="responsive-table">
    <thead>
      <tr>
        <th>Payment Date</th>
        <th>Order Amount</th>
        <th>Ads Cost</th>
        <th>Referrals</th>
        <th>Net Amount</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>2025-06-25</td>
        <td>$1500</td>
        <td>$200</td>
        <td>$100</td>
        <td>$1200</td>
        <td><button>View</button></td>
      </tr>
      <tr>
        <td>2025-06-24</td>
        <td>$900</td>
        <td>$100</td>
        <td>$50</td>
        <td>$750</td>
        <td><button onClick={showDivfunction}>{showDiv ? 'Hide': 'View'}</button></td>
      </tr>
    </tbody>
  </table>
</div>
{showDiv &&
(
<div  style={{
          marginTop: '1rem',
          padding: '1rem',
          backgroundColor: '#f0f0f0',
          border: '1px solid #ccc',
 }} >
    <h1>i am sagar</h1>
</div>
)}


    </>
  )
}
