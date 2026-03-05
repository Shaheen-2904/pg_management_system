import React from "react";
import "../Styles/Sidebar.css";
import pglogo from "../assets/pg_logo.jpg";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div id="logo">
        <img src={pglogo} alt="logo" height={"100px"} width={"240px"} />
      </div>

      <ul>
        {/* <li><Link to="/admin-home">Dashboard</Link></li> */}
        <li>
          <Link to="/user-home">Dashboard</Link>
        </li>

        <li>
          <Link to="/add-pg">Add PG Info</Link>
        </li>
        <li>
          <Link to="/manage-pg">Manage PGs</Link>
        </li>
      </ul>
    </div>
  );
}
