import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../component/sidebar";

const DashboardLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar />
      <main
        style={{
          flex: 1,
          padding: "25px",
          backgroundColor: "#f8f8ff",
          overflowY: "auto",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
