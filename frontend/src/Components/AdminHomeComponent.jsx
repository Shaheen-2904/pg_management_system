import React from "react";
import NavbarComponent from "./Navbar";
import "../Styles/adminHome.css";
import "../Styles/stats.css";
import StatsCardComponent from "./StatsCardComponent";
import PgInfoCard from "./PgInfoCard";

export default function AdminHomePage() {
  return (
      <div className="home-container">
        <NavbarComponent />

        <div className="home-content">
          <StatsCardComponent/>
          <PgInfoCard/>
        </div>
      </div>

  );
}