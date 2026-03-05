import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Components/LayoutComponent";
import AdminHomePage from "./Components/AdminHomeComponent";
import AddPGInfo from "./Components/AddPgInfoComponent";
import Login from "./Components/LoginComponent";
import ManagePGsComponent from "./Components/ManagePGsComponent";
import DetailPgInfo from "./Components/DetailPgInfo";
import UserHomePage from "./Components/UserHomeComponent";
export default function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/login" element={<Login />} />

      {/* Layout wrapper */}
      <Route element={<Layout />}>
        <Route path="/user-home" element={<UserHomePage />} />
        <Route path="/admin-home" element={<AdminHomePage />} />
        <Route path="/add-pg" element={<AddPGInfo />} />
        <Route path="/manage-pg" element={<ManagePGsComponent />} />
        <Route path="/detail-pg-info" element={<DetailPgInfo />} />
      </Route>

      {/* Default route */}
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}
