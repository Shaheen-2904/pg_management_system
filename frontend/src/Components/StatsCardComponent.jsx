import React from 'react'
import "../Styles/stats.css";

export default function StatsCardComponent() {
  return (
   <div className='stats-card'>
    <div id="total-rooms">
           <h2>Total rooms</h2> 
            <h3>100</h3>  
    </div>
    <div id="available-rooms">
        <h2>Available rooms</h2> 
         <h3>60</h3>  
    </div>
   </div>
  )
}
