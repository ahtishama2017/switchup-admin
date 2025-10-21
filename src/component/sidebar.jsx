// import React from "react";
// import { NavLink } from "react-router-dom";

// const Sidebar = () => {
//   const activeStyle = { backgroundColor: "#7b1fa2", color: "#fff" };
//   return (
//     <div style={{ width: "220px", background: "#eee", padding: "20px", height: "100vh" }}>
//       <h2 style={{ color: "#6a1b9a", marginBottom: "30px" }}>SwitchUp Admin</h2>
//       <NavLink to="/home" style={({ isActive }) => isActive ? activeStyle : {}}>Home</NavLink>
//       <br /><br />
//       <NavLink to="/finance" style={({ isActive }) => isActive ? activeStyle : {}}>Finance</NavLink>
//       <br /><br />
//       <NavLink to="/contact-support" style={({ isActive }) => isActive ? activeStyle : {}}>Contact Support</NavLink>
//     </div>
//   );
// };

// export default Sidebar;


import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { path: "/home", label: "Dashboard" },
    { path: "/product-listing", label: "Product Listing" },
    { path: "/finance", label: "Finance" },
    { path: "/user-management", label: "User Management" },
    { path: "/user-messages", label: "User Messages" },
  ];

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Admin Panel</h2>
      <ul style={styles.menu}>
        {links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              style={{
                ...styles.link,
                backgroundColor: location.pathname === link.path ? "#fff" : "transparent",
                color: location.pathname === link.path ? "#6A0DAD" : "#fff",
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "250px",
    backgroundColor: "#6A0DAD",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "30px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "700",
    marginBottom: "30px",
  },
  menu: {
    listStyle: "none",
    padding: 0,
    width: "100%",
  },
  link: {
    display: "block",
    padding: "12px 20px",
    textDecoration: "none",
    color: "#fff",
    fontWeight: "500",
    borderRadius: "8px",
    margin: "8px 15px",
    transition: "0.3s",
  },
};

export default Sidebar;

