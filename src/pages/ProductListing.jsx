// import React from "react";

// const ProductListing = () => {
//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     window.location.href = "/";
//   };

//   const products = [
//     {
//       id: 1,
//       name: "iPhone 13",
//       category: "Electronics",
//       owner: "Ali Khan",
//       location: "Karachi",
//       offer: "Rs. 120,000",
//       status: "Active",
//     },
//     {
//       id: 2,
//       name: "Mountain Bike",
//       category: "Sports",
//       owner: "Sara Ahmed",
//       location: "Lahore",
//       offer: "Rs. 45,000",
//       status: "Pending",
//     },
//     {
//       id: 3,
//       name: "Leather Jacket",
//       category: "Fashion",
//       owner: "Bilal Hussain",
//       location: "Islamabad",
//       offer: "Rs. 8,000",
//       status: "Swapped",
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
//           <a href="/product-listing" style={{ ...styles.navItem, backgroundColor: "#7B1FA2" }}>
//             Product Listing
//           </a>
//           <a href="/user-management" style={styles.navItem}>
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

//       {/* Main Content */}
//       <main style={styles.main}>
//         <div style={styles.header}>
//           <h1 style={styles.title}>Product Listing</h1>
//           <div style={styles.buttons}>
//             <button style={styles.settingBtn}>Settings</button>
//             <button style={styles.logoutBtn} onClick={handleLogout}>
//               Logout
//             </button>
//           </div>
//         </div>

//         <hr style={styles.divider} />

//         {/* Product Table */}
//         <div style={styles.tableContainer}>
//           <table style={styles.table}>
//             <thead>
//               <tr>
//                 <th style={styles.th}>Product Name</th>
//                 <th style={styles.th}>Category</th>
//                 <th style={styles.th}>Owner</th>
//                 <th style={styles.th}>Location</th>
//                 <th style={styles.th}>Cash Offer</th>
//                 <th style={styles.th}>Status</th>
//                 <th style={styles.th}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {products.map((product) => (
//                 <tr key={product.id} style={styles.tr}>
//                   <td style={styles.td}>{product.name}</td>
//                   <td style={styles.td}>{product.category}</td>
//                   <td style={styles.td}>{product.owner}</td>
//                   <td style={styles.td}>{product.location}</td>
//                   <td style={styles.td}>{product.offer}</td>
//                   <td style={styles.td}>
//                     <span
//                       style={{
//                         ...styles.statusBadge,
//                         backgroundColor:
//                           product.status === "Active"
//                             ? "#A5D6A7"
//                             : product.status === "Pending"
//                             ? "#FFF59D"
//                             : "#EF9A9A",
//                       }}
//                     >
//                       {product.status}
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

// export default ProductListing;



import React from "react";

const ProductListing = () => {
  const products = [
    { id: 1, name: "iPhone 14", owner: "Ali", status: "Available", price: "Rs. 200,000" },
    { id: 2, name: "MacBook Pro", owner: "Hina", status: "Swapped", price: "Rs. 350,000" },
    { id: 3, name: "Samsung S23", owner: "Ahmed", status: "Available", price: "Rs. 180,000" },
    { id: 4, name: "AirPods", owner: "Sara", status: "Swapped", price: "Rs. 25,000" },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Product Listing</h1>
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th>ID</th>
              <th>Product</th>
              <th>Owner</th>
              <th>Status</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={styles.tableRow}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.owner}</td>
                <td style={{ color: p.status === "Swapped" ? "green" : "#6A0DAD" }}>{p.status}</td>
                <td>{p.price}</td>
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

export default ProductListing;
