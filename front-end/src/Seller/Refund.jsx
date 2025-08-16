import React from 'react'
import '../aaset/Seller_CSS/Refund.css'

 import { BiDotsVerticalRounded } from "react-icons/bi";
export default function Refund() {
  return (
    <>
    <div className="fiter_part">
        <div className="search-part">
            <input type= "search" placeholder='search'/>
        </div>
        <div className="filter_navigate_R">
  <h2>All</h2>
  <h2>Pending</h2>
  <h2>Approved</h2>
  <h2>Rejected</h2>
  <h2>By Category</h2>
  <h2><input type='date'/></h2>
</div>

 

    </div>
    <div className="refund_table_wrapper">
        <table className="refund_table">
  <thead>
    <tr>
      <th>Refund ID</th>
      <th>Order ID</th>
      <th>Product</th>
      <th>Customer</th>
      <th>Payment Method</th>
      <th>Status</th>
      <th>Picked up</th>
      <th>Order Date</th>
      <th>Total Price</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>RF1001</td>
      <td>ORD1234</td>
      <td>Wireless Earbuds</td>
      <td>Aman Verma</td>
      <td>Cash on Delivery</td>
      <td><span className="status pending">Pending</span></td>
      <td>Yes</td>
      <td>2025-06-20</td>
      <td>₹2,499</td>
        <td><BiDotsVerticalRounded/></td>
    </tr>
    <tr>
      <td>RF1002</td>
      <td>ORD1235</td>
      <td>Smart Watch</td>
      <td>Priya Yadav</td>
      <td>UPI</td>
      <td><span className="status approved">Approved</span></td>
      <td>No</td>
      <td>2025-06-18</td>
      <td>₹1,999</td>
      <td><BiDotsVerticalRounded/></td>
    </tr>
  </tbody>
</table>

      </div>
    </>
  )
}
