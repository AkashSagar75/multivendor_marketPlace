import React from 'react'
import Sellernavber from './Sellernavber'
import '../aaset/Seller_CSS/SellerHome.css'
import { PieChart } from '@mui/x-charts/PieChart';
 
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { LineChart } from '@mui/x-charts/LineChart';

export default function SellerHome() {
  const [connectNulls, setConnectNulls] = React.useState(true);
  return (
    <>
    
   
 
  <div className='headcards' >
    
      <div className="products ">
        <h1 >Total Products</h1>
      </div>
     
    
      <div className="orders">
        <h1  >Total Orders</h1>
      </div>
     
     
      <div className=" earring">
        <h1>Total Earring</h1>
      </div>
    
  </div>
  <div className="analsy">
  <div className="container">
   
      <LineChart
        xAxis={[{ data: [1, 2, 3, 5, 8, 10, 12, 15, 16, 18, 20] }]}
        series={[
          {
            data: [2, 5, 6.5, 3, 8, 10, 9.5, 2.5, 6, 10, 8],
          },
          {
            data: [null, null, 5.5, 2, null, null, 8.5, 1.5, 5],
            connectNulls,
            area: true,
          },
        ]}
        height={200}
        margin={{ bottom: 10 }}
        skipAnimation
      />
     
  </div>
  <div className="piechart">
    <PieChart
      series={[
        {
          data: [
            { id: 0, value: 10, label: 'series A' },
            { id: 1, value: 15, label: 'series B' },
            { id: 2, value: 20, label: 'series C' },
          ],
        },
      ]}
      width={200}
      height={200}
    />
  </div>
</div>

    
  
    </>
  )
}
