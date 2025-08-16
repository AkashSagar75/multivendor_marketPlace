import React from 'react'
import '../aaset/Seller_CSS/Invoice.css'

export default function InvoiceList() {
  return (
    <>
    <h1>Invoice List</h1>
       <div className="invoice_part">
        <div className="search_part">
            <input type= "search" placeholder='Search Her'/>

        </div>
           <div className="filter_navigate_invoice">
            <h2>All</h2>
            <h2>Status</h2>
            <h2><input type="date"/></h2>
            <button>Add Product</button>
            
           </div>
       </div>
       <div className="invoice_table_wrapper">
  <table className="invoice_table">
    <thead>
      <tr>
        <th>Invoice</th>
        <th>Customer</th>
        <th>Order</th>
        <th>Date</th>
        <th>Status</th>
        <th>Amount</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>#INV001</td>
        <td>Neelam Sagar</td>
        <td>ORD1234</td>
        <td>2025-06-20</td>
        <td></td>
        <td>₹3,500</td>
      </tr>
      <tr>
        <td>#INV002</td>
        <td>Akash Kumar</td>
        <td>ORD1235</td>
        <td>2025-06-19</td>
        <td></td>
        <td>₹2,200</td>
      </tr>
    </tbody>
  </table>
</div>

       </>
  )
}
