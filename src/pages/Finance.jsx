// import React from "react";

// const Finance = () => {
//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     window.location.href = "/";
//   };

//   const transactions = [
//     {
//       id: 1,
//       user: "Ali Khan",
//       type: "Sale",
//       amount: "PKR 3,500",
//       date: "10 Oct 2025",
//       status: "Completed",
//     },
//     {
//       id: 2,
//       user: "Sara Ahmed",
//       type: "Withdrawal",
//       amount: "PKR 1,200",
//       date: "12 Oct 2025",
//       status: "Pending",
//     },
//     {
//       id: 3,
//       user: "Bilal Hussain",
//       type: "Purchase",
//       amount: "PKR 2,800",
//       date: "15 Oct 2025",
//       status: "Failed",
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
//           <a href="/user-management" style={styles.navItem}>
//             User Management
//           </a>
//           <a
//             href="/finance"
//             style={{ ...styles.navItem, backgroundColor: "#7B1FA2" }}
//           >
//             Finance
//           </a>
//           <a href="/contact-support" style={styles.navItem}>
//             Contact Support
//           </a>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main style={styles.main}>
//         <div style={styles.header}>
//           <h1 style={styles.title}>Finance Overview</h1>
//           <div style={styles.buttons}>
//             <button style={styles.settingBtn}>Settings</button>
//             <button style={styles.logoutBtn} onClick={handleLogout}>
//               Logout
//             </button>
//           </div>
//         </div>

//         <hr style={styles.divider} />

//         {/* Finance Summary Cards */}
//         <div style={styles.statsContainer}>
//           <div style={styles.statCard}>
//             <h3 style={styles.statTitle}>Total Revenue</h3>
//             <p style={styles.statValue}>PKR 120,500</p>
//           </div>
//           <div style={styles.statCard}>
//             <h3 style={styles.statTitle}>Pending Payments</h3>
//             <p style={styles.statValue}>PKR 7,800</p>
//           </div>
//           <div style={styles.statCard}>
//             <h3 style={styles.statTitle}>Total Withdrawals</h3>
//             <p style={styles.statValue}>PKR 54,200</p>
//           </div>
//         </div>

//         {/* Transactions Table */}
//         <div style={styles.tableContainer}>
//           <h2 style={styles.subTitle}>Recent Transactions</h2>
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th style={styles.th}>User</th>
//                 <th style={styles.th}>Type</th>
//                 <th style={styles.th}>Amount</th>
//                 <th style={styles.th}>Date</th>
//                 <th style={styles.th}>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {transactions.map((t) => (
//                 <tr key={t.id} style={styles.tr}>
//                   <td style={styles.td}>{t.user}</td>
//                   <td style={styles.td}>{t.type}</td>
//                   <td style={styles.td}>{t.amount}</td>
//                   <td style={styles.td}>{t.date}</td>
//                   <td style={styles.td}>
//                     <span
//                       style={{
//                         ...styles.statusBadge,
//                         backgroundColor:
//                           t.status === "Completed"
//                             ? "#A5D6A7"
//                             : t.status === "Pending"
//                             ? "#FFF59D"
//                             : "#EF9A9A",
//                       }}
//                     >
//                       {t.status}
//                     </span>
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
//   statsContainer: {
//     display: "flex",
//     gap: "20px",
//     marginBottom: "30px",
//   },
//   statCard: {
//     flex: 1,
//     backgroundColor: "#fff",
//     borderRadius: "12px",
//     padding: "20px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//     textAlign: "center",
//   },
//   statTitle: {
//     color: "#6A0DAD",
//     fontWeight: "600",
//     marginBottom: "10px",
//   },
//   statValue: {
//     fontSize: "22px",
//     fontWeight: "bold",
//     color: "#333",
//   },
//   tableContainer: {
//     backgroundColor: "#fff",
//     borderRadius: "10px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//     padding: "20px",
//   },
//   subTitle: {
//     color: "#6A0DAD",
//     fontWeight: "600",
//     marginBottom: "15px",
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
//   statusBadge: {
//     padding: "5px 10px",
//     borderRadius: "10px",
//     color: "#333",
//     fontWeight: "600",
//   },
// };

// export default Finance;



import React from "react";

const Finance = () => {
  const transactions = [
    { id: 1, user: "Ali", amount: "Rs. 5,000", type: "Credit", date: "2025-10-10" },
    { id: 2, user: "Hina", amount: "Rs. 2,500", type: "Debit", date: "2025-10-09" },
    { id: 3, user: "Ahmed", amount: "Rs. 10,000", type: "Credit", date: "2025-10-08" },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Finance Overview</h1>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th>ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id} style={styles.tableRow}>
                <td>{t.id}</td>
                <td>{t.user}</td>
                <td>{t.amount}</td>
                <td style={{ color: t.type === "Credit" ? "green" : "red" }}>{t.type}</td>
                <td>{t.date}</td>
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

export default Finance;
