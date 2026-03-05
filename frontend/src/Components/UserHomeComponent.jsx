import React from 'react'
import NavbarComponent from "./Navbar";
import "../Styles/adminHome.css";
import "../Styles/stats.css";
import PgInfoCard from "./PgInfoCard";
import UserStatsComponent from './UserStatsComponent';

export default function UserHomeComponent() {
 return (
       <div className="home-container">
         <NavbarComponent />
 
         <div className="home-content">
           <UserStatsComponent/>
           <PgInfoCard/>
         </div>
       </div>
 
   );
}
