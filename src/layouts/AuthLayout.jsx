// import React from "react";
// import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";

// function AdminLayout() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const menuItems = [
//     { name: "Dashboard", path: "/dashboard" },
//     { name: "Listing", path: "/listing" },
//     { name: "Finance", path: "/finance" },
//     { name: "User Management", path: "/user-management" },
//     { name: "Contact Support", path: "/contact-support" },
//   ];

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     navigate("/login");
//   };

//   return (
//     <div style={styles.layout}>
//       {/* Sidebar */}
//       <div style={styles.sidebar}>
//         <h2 style={styles.logo}>SwitchUp</h2>
//         <ul style={styles.menu}>
//           {menuItems.map((item, i) => (
//             <li
//               key={i}
//               style={{
//                 ...styles.menuItem,
//                 backgroundColor:
//                   location.pathname === item.path ? "#e3f2fd" : "transparent",
//                 fontWeight:
//                   location.pathname === item.path ? "600" : "normal",
//               }}
//             >
//               <Link to={item.path} style={styles.link}>
//                 {item.name}
//               </Link>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* Main content */}
//       <div style={styles.main}>
//         <div style={styles.topbar}>
//           <h3 style={{ fontWeight: "600" }}>Hi SwitchUp Admin!</h3>
//           <div style={styles.topButtons}>
//             <button style={styles.settingBtn}>⚙️ Settings</button>
//             <button style={styles.logoutBtn} onClick={handleLogout}>
//               🚪 Logout
//             </button>
//           </div>
//         </div>

//         <div style={styles.pageContent}>
//           <Outlet />
//         </div>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   layout: {
//     display: "flex",
//     height: "100vh",
//     overflow: "hidden",
//     backgroundColor: "#f5f6fa",
//     fontFamily: "Poppins, sans-serif",
//   },
//   sidebar: {
//     width: "240px",
//     backgroundColor: "#fff",
//     borderRight: "1px solid #ddd",
//     padding: "20px",
//   },
//   logo: {
//     fontSize: "22px",
//     fontWeight: "700",
//     marginBottom: "30px",
//     color: "#0077ff",
//   },
//   menu: {
//     listStyle: "none",
//     padding: 0,
//     margin: 0,
//   },
//   menuItem: {
//     padding: "12px 10px",
//     borderRadius: "6px",
//     marginBottom: "8px",
//     cursor: "pointer",
//   },
//   link: {
//     textDecoration: "none",
//     color: "#333",
//   },
//   main: {
//     flexGrow: 1,
//     padding: "20px",
//   },
//   topbar: {
//     background: "#fff",
//     borderRadius: "10px",
//     padding: "15px 20px",
//     boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   topButtons: {
//     display: "flex",
//     gap: "10px",
//   },
//   settingBtn: {
//     background: "#0077ff",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     padding: "6px 12px",
//     cursor: "pointer",
//   },
//   logoutBtn: {
//     background: "#ff4747",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     padding: "6px 12px",
//     cursor: "pointer",
//   },
//   pageContent: {
//     marginTop: "20px",
//   },
// };

// export default AdminLayout;





import React from "react";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f5f3ff",
      }}
    >
      <Outlet />
    </div>
  );
};

export default AuthLayout;
