import "../Styles/layout.css";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

export default function LayoutComponent() {
  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Outlet />
      </div>
    </div>
  );
}