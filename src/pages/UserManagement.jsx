// import React from "react";

// const UserManagement = () => {
//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     window.location.href = "/";
//   };

//   const users = [
//     {
//       id: 1,
//       name: "Ali Khan",
//       email: "alikhan@example.com",
//       location: "Karachi",
//       joined: "12 Feb 2024",
//       status: "Active",
//     },
//     {
//       id: 2,
//       name: "Sara Ahmed",
//       email: "sara@example.com",
//       location: "Lahore",
//       joined: "03 Mar 2024",
//       status: "Pending",
//     },
//     {
//       id: 3,
//       name: "Bilal Hussain",
//       email: "bilalh@example.com",
//       location: "Islamabad",
//       joined: "22 Jan 2024",
//       status: "Banned",
//     },
//   ];

//   return (
//     <div style={styles.container}>
//       {/* Sidebar */}
//       <aside style={styles.sidebar}>
//         <h2 style={styles.logo}>SwitchUp</h2>
//         <nav style={styles.nav}>
//           <a href="/home" style={styles.navItem}>
//             Dashboard
//           </a>
//           <a href="/product-listing" style={styles.navItem}>
//             Product Listing
//           </a>
//           <a href="/user-management" style={{ ...styles.navItem, backgroundColor: "#7B1FA2" }}>
//             User Management
//           </a>
//           <a href="/finance" style={styles.navItem}>
//             Finance
//           </a>
//           <a href="/contact-support" style={styles.navItem}>
//             Contact Support
//           </a>
//         </nav>
//       </aside>

//       {/* Main Section */}
//       <main style={styles.main}>
//         <div style={styles.header}>
//           <h1 style={styles.title}>User Management</h1>
//           <div style={styles.buttons}>
//             <button style={styles.settingBtn}>Settings</button>
//             <button style={styles.logoutBtn} onClick={handleLogout}>
//               Logout
//             </button>
//           </div>
//         </div>

//         <hr style={styles.divider} />

//         {/* User Table */}
//         <div style={styles.tableContainer}>
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th style={styles.th}>Name</th>
//                 <th style={styles.th}>Email</th>
//                 <th style={styles.th}>Location</th>
//                 <th style={styles.th}>Joined</th>
//                 <th style={styles.th}>Status</th>
//                 <th style={styles.th}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {users.map((user) => (
//                 <tr key={user.id} style={styles.tr}>
//                   <td style={styles.td}>{user.name}</td>
//                   <td style={styles.td}>{user.email}</td>
//                   <td style={styles.td}>{user.location}</td>
//                   <td style={styles.td}>{user.joined}</td>
//                   <td style={styles.td}>
//                     <span
//                       style={{
//                         ...styles.statusBadge,
//                         backgroundColor:
//                           user.status === "Active"
//                             ? "#A5D6A7"
//                             : user.status === "Pending"
//                             ? "#FFF59D"
//                             : "#EF9A9A",
//                       }}
//                     >
//                       {user.status}
//                     </span>
//                   </td>
//                   <td style={styles.td}>
//                     <button style={styles.viewBtn}>View</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </main>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     display: "flex",
//     height: "100vh",
//     width: "100vw",
//     backgroundColor: "#f8f8ff",
//     fontFamily: "'Poppins', sans-serif",
//     overflow: "hidden",
//   },
//   sidebar: {
//     width: "260px",
//     backgroundColor: "#6A0DAD",
//     color: "#fff",
//     padding: "20px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "flex-start",
//   },
//   logo: {
//     fontSize: "26px",
//     fontWeight: "bold",
//     marginBottom: "40px",
//   },
//   nav: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "20px",
//     width: "100%",
//   },
//   navItem: {
//     color: "#fff",
//     textDecoration: "none",
//     fontSize: "16px",
//     fontWeight: "500",
//     padding: "10px 15px",
//     borderRadius: "10px",
//     transition: "0.3s",
//   },
//   main: {
//     flex: 1,
//     padding: "30px",
//     overflowY: "auto",
//   },
//   header: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },
//   title: {
//     fontSize: "24px",
//     color: "#6A0DAD",
//     fontWeight: "bold",
//   },
//   buttons: {
//     display: "flex",
//     gap: "10px",
//   },
//   settingBtn: {
//     backgroundColor: "#9575CD",
//     color: "#fff",
//     border: "none",
//     padding: "8px 16px",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontSize: "14px",
//   },
//   logoutBtn: {
//     backgroundColor: "#6A0DAD",
//     color: "#fff",
//     border: "none",
//     padding: "8px 16px",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontSize: "14px",
//   },
//   divider: {
//     margin: "10px 0 30px",
//     borderColor: "#6A0DAD",
//   },
//   tableContainer: {
//     backgroundColor: "#fff",
//     borderRadius: "10px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//     padding: "20px",
//   },
//   table: {
//     width: "100%",
//     borderCollapse: "collapse",
//   },
//   th: {
//     textAlign: "left",
//     padding: "12px",
//     backgroundColor: "#EDE7F6",
//     color: "#6A0DAD",
//     fontWeight: "600",
//     borderBottom: "2px solid #D1C4E9",
//   },
//   tr: {
//     borderBottom: "1px solid #f0f0f0",
//   },
//   td: {
//     padding: "12px",
//     color: "#333",
//   },
//   viewBtn: {
//     backgroundColor: "#6A0DAD",
//     color: "#fff",
//     border: "none",
//     padding: "6px 12px",
//     borderRadius: "6px",
//     cursor: "pointer",
//     fontSize: "13px",
//   },
//   statusBadge: {
//     padding: "5px 10px",
//     borderRadius: "10px",
//     color: "#333",
//     fontWeight: "600",
//   },
// };

// export default UserManagement;



import React from "react";

const UserManagement = () => {
  const users = [
    { id: 1, name: "Ali", email: "ali@gmail.com", status: "Active" },
    { id: 2, name: "Hina", email: "hina@gmail.com", status: "Active" },
    { id: 3, name: "Ahmed", email: "ahmed@gmail.com", status: "Blocked" },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>User Management</h1>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} style={styles.tableRow}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td style={{ color: u.status === "Active" ? "green" : "red" }}>{u.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "20px", fontFamily: "'Poppins', sans-serif" },
  title: { fontSize: "24px", fontWeight: "700", color: "#6A0DAD", marginBottom: "20px" },
  tableContainer: {
    backgroundColor: "#fff",
    borderRadius: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    padding: "20px",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  tableHead: { backgroundColor: "#6A0DAD", color: "#fff", textAlign: "left" },
  tableRow: { borderBottom: "1px solid #ddd" },
};

export default UserManagement;
