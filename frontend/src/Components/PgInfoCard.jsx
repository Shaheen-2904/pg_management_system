import React from 'react'
import { Link } from 'react-router-dom';
import "../Styles/pgInfo.css";

export default function PgInfoCard() {
  return (
    <>
    <h2>View PGs here</h2>
    <div className='pg-info-container'>
     <div className="pg-info-card">
      <h2>Hometel Women's PG</h2>
      <p>Location - Image hospital road, Madhapur</p>
      <Link to="/detail-pg-info">Click here for more details</Link>
    </div> 
    <div className="pg-info-card">
      <h2>Saanvi PG</h2>
      <p>Location - Image hospital road, Madhapur</p>
      <Link to="/detail-pg-info">Click here for more details</Link>
    </div> 
    <div className="pg-info-card">
      <h2>Nexus Women's PG</h2>
      <p>Location - Near Madhapur</p>
      <Link to="/detail-pg-info">Click here for more details</Link>
    </div> 
    <div className="pg-info-card">
      <h2>Dream Homes PG</h2>
      <p>Location -Gachibowli</p>
      <Link to="/detail-pg-info">Click here for more details</Link>
    </div> 
   </div>
</>
  )
}
