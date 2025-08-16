import React from 'react'
import '../aaset/Seller_CSS/Return.css'
 import { BiDotsVerticalRounded } from "react-icons/bi";
export default function Return() {
  return (
    <>
  <div className="filter_part">
  <div className="search_part">
    <input type="search" placeholder="Search by Order ID or Product Name" />
  </div>
  <div className="filter_navigate">
    <h2>All</h2>
    <h2>Pending</h2>
    <h2>Approved</h2>
    <h2>Rejected</h2>
    <h2>Category</h2>
    <h2>Status</h2>
  </div>
</div>

<div className="return_table_wrapper">
    <table className="return_table">
      <thead>
        <tr>
          <th>Return ID</th>
          <th>Order ID</th>
          <th>Product</th>
          <th>Customer</th>
          <th>Reason</th>
          <th>Status</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>R-1001</td>
          <td>ORD-7854</td>
          <td>Bluetooth Speaker</td>
          <td>Rahul Mehta</td>
          <td>Defective item</td>
          <td><span className="status pending">Pending</span></td>
          <td>2025-06-20</td>
          
           <td><BiDotsVerticalRounded/></td>
          
        </tr>
        <tr>
          <td>R-1002</td>
          <td>ORD-7860</td>
          <td>Smart Watch</td>
          <td>Priya Sinha</td>
          <td>Wrong product</td>
          <td><span className="status approved">Approved</span></td>
          <td>2025-06-18</td>
           <td><BiDotsVerticalRounded/></td>
        </tr>
      </tbody>
    </table>
  </div>

    
    </>
  )
}
