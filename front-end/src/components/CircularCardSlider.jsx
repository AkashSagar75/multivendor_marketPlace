import React, { useEffect, useState, useRef } from 'react';
import { LuSalad ,LuMilkOff} from "react-icons/lu";
import { GiStairsCake ,GiFruitBowl} from "react-icons/gi";
import { CiTextAlignLeft } from 'react-icons/ci';
const CircularCardSlider = () => {
   const sliderRef = useRef(null);

  useEffect(() => {
    let scrollAmount = 0;
    const scrollStep = 1; // Speed
    const interval = setInterval(() => {
      if (sliderRef.current) {
        scrollAmount += scrollStep;
        sliderRef.current.scrollLeft = scrollAmount;
        if (scrollAmount >= sliderRef.current.scrollWidth / 2) {
          scrollAmount = 0; // Reset for infinite loop
        }
      }
    }, 20); // Smoothness

    return () => clearInterval(interval);
  }, []);

  // Dummy card data
  const cardStyle = {
   
   
   
  
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  transition: 'transform 0.3s ease',
  cursor: 'pointer',
};
const iconStyle = {
  color: 'blue',
  fontSize: '32px',
  marginBottom: '8px',
};

const labelStyle = {
  fontSize: '16px',
  color: '#333',
  margin: 0,
};
  const cards = [
  <div key={1} style={cardStyle}>
     
        <LuSalad style={iconStyle} />
        <h4 style={labelStyle} >Salad</h4>

     
  </div>,
 <div key={1} style={cardStyle}>
     
        <LuMilkOff   style={iconStyle} />
        <h4 style={labelStyle}>Milk</h4>
     
  </div>,
  <div key={1} style={cardStyle}>
     
        <GiFruitBowl style={iconStyle} />
        <h4 style={labelStyle} >Fruit and Vegetables</h4>
     
  </div>,
  <div key={1} style={cardStyle}>
     
        <GiStairsCake style={iconStyle} />
        <h4 style={labelStyle} >Bakery</h4>
     
  </div>,
   
];


  return (
    <div
      ref={sliderRef}
      style={{
        display: 'flex',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        width: '100%',
        
        margin: '0 auto',
        
        padding: '10px',
      }}
    >
      {/* Duplicate cards for seamless infinite scroll */}
      {[...cards, ...cards].map((card, index) => (
        <div className='card'
          key={index}
          style={{
            minWidth: '150px',
            height: '100px',
            marginRight: '10px',
            backgroundColor: '',
            borderRadius: '10px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontWeight: 'bold',
            fontSize: '18px',
            flexShrink: 0,
          }}
        >
          {card}
        </div>
      ))}
    </div>
  );
};


export default CircularCardSlider;
