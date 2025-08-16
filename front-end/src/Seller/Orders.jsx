import React from 'react'
 import '../aaset/Seller_CSS/Orders.css'
  import { BiDotsVerticalRounded } from "react-icons/bi";
export default function Orders() {
  return (
    <>
    <div className="order_filter_part">
        <div className="search_part">
            <input type='search' placeholder='Search here'>
            </input>
        </div>
        <div className="filter_navigate">
             <select>
            <option value="30_days">30 Days</option>
            <option value="90_days">90 Days</option>
            <option value="last_year"> Last year</option>
        </select>
        <input type='date'/>
        </div>

       
    </div>
    <div className="order_details">
        <table>
            <thead>
                <tr>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>Payment Status</th>
                    <th>Fullfilment Status</th>
                    <th>Shipping Method</th>
                    <th>Total Price</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                 <tr>
  <td>Apple iPhone 14</td>
  <td>2025-06-20</td>
  <td>John Doe</td>
  <td>Paid</td>
  <td>Shipped</td>
  <td>FedEx</td>
  <td>₹79,999</td>
  <td><BiDotsVerticalRounded/></td>
</tr>
            </tbody>
        </table>
    </div>
    </>
  )
}
