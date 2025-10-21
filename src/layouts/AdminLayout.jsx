// import React from "react";
// import Sidebar from "../component/sidebar";

// const AdminLayout = ({ children }) => {
//   return (
//     <div style={styles.layout}>
//       <Sidebar />
//       <div style={styles.content}>
//         <div style={styles.topbar}>
//           <h2 style={styles.logo}>SwitchUp Admin</h2>
//           <div style={styles.right}>
//             <button
//               onClick={() => {
//                 localStorage.removeItem("isLoggedIn");
//                 window.location.href = "/";
//               }}
//               style={styles.logoutBtn}
//             >
//               Logout
//             </button>
//           </div>
//         </div>
//         <div style={styles.pageContent}>{children}</div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   layout: {
//     display: "flex",
//     minHeight: "100vh",
//     fontFamily: "'Poppins', sans-serif",
//   },
//   content: {
//     flex: 1,
//     backgroundColor: "#F5F3FA",
//     display: "flex",
//     flexDirection: "column",
//   },
//   topbar: {
//     backgroundColor: "#6A0DAD",
//     color: "#fff",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "15px 30px",
//   },
//   logo: {
//     fontWeight: "700",
//     fontSize: "20px",
//   },
//   right: {
//     display: "flex",
//     alignItems: "center",
//     gap: "15px",
//   },
//   logoutBtn: {
//     backgroundColor: "#fff",
//     color: "#6A0DAD",
//     border: "none",
//     borderRadius: "8px",
//     padding: "8px 16px",
//     fontWeight: "600",
//     cursor: "pointer",
//   },
//   pageContent: {
//     padding: "25px",
//     flexGrow: 1,
//   },
// };

// export default AdminLayout;






import React, { useState } from "react";
import Sidebar from "../component/sidebar";
import { FaUserCircle, FaCog, FaSignOutAlt } from "react-icons/fa";

const AdminLayout = ({ children }) => {
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/";
  };

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.mainContent}>
        {/* Navbar */}
        <div style={styles.topbar}>
          <h2 style={styles.logo}>SwitchUp Admin</h2>

          {/* Profile Section */}
          <div style={styles.profileWrapper}>
            <div onClick={() => setOpen(!open)} style={styles.profileButton}>
              <FaUserCircle size={22} />
              <span style={{ marginLeft: 8 }}>Admin</span>
            </div>

            {open && (
              <div style={styles.dropdown}>
                <div
                  style={styles.dropdownItem}
                  onClick={() => (window.location.href = "/profile")}
                >
                  <FaUserCircle /> <span>Profile</span>
                </div>
                <div
                  style={styles.dropdownItem}
                  onClick={() => (window.location.href = "/settings")}
                >
                  <FaCog /> <span>Settings</span>
                </div>
                <div
                  style={{ ...styles.dropdownItem, color: "#E53935" }}
                  onClick={handleLogout}
                >
                  <FaSignOutAlt /> <span>Logout</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Page Content */}
        <div style={styles.pageContent}>{children}</div>
      </div>
    </div>
  );
};

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif",
  },
  mainContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#F5F3FA",
  },
  topbar: {
    background: "linear-gradient(90deg, #6A0DAD, #8E24AA)",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    position: "relative",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "700",
  },
  profileWrapper: {
    position: "relative",
  },
  profileButton: {
    display: "flex",
    alignItems: "center",
    backgroundColor: "#fff",
    color: "#6A0DAD",
    borderRadius: "30px",
    padding: "8px 16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },
  dropdown: {
    position: "absolute",
    top: "50px",
    right: 0,
    backgroundColor: "#fff",
    color: "#333",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
    width: "160px",
    overflow: "hidden",
    zIndex: 99,
  },
  dropdownItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 15px",
    cursor: "pointer",
    transition: "0.2s",
  },
  pageContent: {
    padding: "25px",
    flexGrow: 1,
  },
};

export default AdminLayout;
