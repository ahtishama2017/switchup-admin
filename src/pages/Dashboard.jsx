// 


// 



// 



// 




// import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";

// const Dashboard = () => {
//   const data = [
//     { name: "Jan", listings: 1200 },
//     { name: "Feb", listings: 1800 },
//     { name: "Mar", listings: 1500 },
//     { name: "Apr", listings: 2000 },
//     { name: "May", listings: 1000 },
//     { name: "Jun", listings: 2100 },
//     { name: "Jul", listings: 1800 },
//     { name: "Aug", listings: 2300 },
//     { name: "Sep", listings: 1900 },
//     { name: "Oct", listings: 2500 },
//   ];

//   const handleLogout = () => {
//     localStorage.removeItem("isLoggedIn");
//     window.location.href = "/";
//   };

//   return (
//     <div style={styles.container}>
//       {/* Sidebar */}
//       <aside style={styles.sidebar}>
//         <h2 style={styles.logo}>SwitchUp</h2>
//         <nav style={styles.nav}>
//           <a href="/home" style={styles.navItem}>Dashboard</a>
//           <a href="/product-listing" style={styles.navItem}>Product Listing</a>
//           <a href="/user-management" style={styles.navItem}>User Management</a>
//           <a href="/finance" style={styles.navItem}>Finance</a>
//           <a href="/contact-support" style={styles.navItem}>Contact Support</a>
//         </nav>
//       </aside>

//       {/* Main Dashboard */}
//       <main style={styles.main}>
//         <div style={styles.header}>
//           <h1 style={styles.title}>Hi, SwitchUp Admin 👋</h1>
//           <div style={styles.topButtons}>
//             <button style={styles.settingsBtn}>⚙️ Settings</button>
//             <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
//           </div>
//         </div>

//         <hr style={styles.divider} />

//         {/* Stats Cards */}
//         <div style={styles.statsContainer}>
//           <div style={{ ...styles.card, backgroundColor: "#A8D5BA" }}>
//             <h3 style={styles.cardTitle}>Total Users</h3>
//             <p style={styles.cardValue}>6,784</p>
//           </div>
//           <div style={{ ...styles.card, backgroundColor: "#8EC9F5" }}>
//             <h3 style={styles.cardTitle}>Total Products</h3>
//             <p style={styles.cardValue}>424</p>
//           </div>
//           <div style={{ ...styles.card, backgroundColor: "#D1A9E0" }}>
//             <h3 style={styles.cardTitle}>Swapped Products</h3>
//             <p style={styles.cardValue}>28</p>
//           </div>
//         </div>

//         {/* Chart */}
//         <div style={styles.chartContainer}>
//           <h3 style={styles.chartTitle}>Monthly Listing Stats</h3>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={data}>
//               <XAxis dataKey="name" stroke="#6A0DAD" />
//               <YAxis stroke="#6A0DAD" />
//               <Tooltip />
//               <Bar dataKey="listings" fill="#6A0DAD" barSize={45} />
//             </BarChart>
//           </ResponsiveContainer>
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
//   topButtons: {
//     display: "flex",
//     gap: "10px",
//   },
//   settingsBtn: {
//     backgroundColor: "#fff",
//     border: "2px solid #6A0DAD",
//     color: "#6A0DAD",
//     padding: "8px 14px",
//     borderRadius: "8px",
//     fontWeight: "600",
//     cursor: "pointer",
//   },
//   logoutBtn: {
//     backgroundColor: "#6A0DAD",
//     color: "#fff",
//     border: "none",
//     padding: "8px 14px",
//     borderRadius: "8px",
//     cursor: "pointer",
//     fontWeight: "600",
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
//   card: {
//     flex: 1,
//     padding: "20px",
//     borderRadius: "15px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//     textAlign: "center",
//   },
//   cardTitle: {
//     fontSize: "16px",
//     fontWeight: "600",
//     marginBottom: "10px",
//   },
//   cardValue: {
//     fontSize: "28px",
//     fontWeight: "bold",
//   },
//   chartContainer: {
//     backgroundColor: "#fff",
//     padding: "20px",
//     borderRadius: "15px",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//   },
//   chartTitle: {
//     fontSize: "18px",
//     fontWeight: "600",
//     marginBottom: "15px",
//     color: "#6A0DAD",
//   },
// };

// export default Dashboard;



import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const data = [
    { name: "Jan", listings: 1200 },
    { name: "Feb", listings: 1800 },
    { name: "Mar", listings: 1500 },
    { name: "Apr", listings: 2000 },
    { name: "May", listings: 1000 },
    { name: "Jun", listings: 2100 },
  ];

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Hi, SwitchUp Admin 👋</h1>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsContainer}>
        <div style={{ ...styles.card, backgroundColor: "#A8D5BA" }}>
          <h3 style={styles.cardTitle}>Total Users</h3>
          <p style={styles.cardValue}>6,784</p>
        </div>
        <div style={{ ...styles.card, backgroundColor: "#8EC9F5" }}>
          <h3 style={styles.cardTitle}>Total Products</h3>
          <p style={styles.cardValue}>424</p>
        </div>
        <div style={{ ...styles.card, backgroundColor: "#D1A9E0" }}>
          <h3 style={styles.cardTitle}>Swapped Products</h3>
          <p style={styles.cardValue}>28</p>
        </div>
      </div>

      {/* Chart Section */}
      <div style={styles.chartContainer}>
        <h3 style={styles.chartTitle}>Monthly Listing Stats</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="listings" fill="#6A0DAD" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "25px",
    padding: "20px",
    fontFamily: "'Poppins', sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#6A0DAD",
  },
  statsContainer: {
    display: "flex",
    gap: "20px",
  },
  card: {
    flex: 1,
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: "600",
    marginBottom: "10px",
  },
  cardValue: {
    fontSize: "28px",
    fontWeight: "bold",
  },
  chartContainer: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  chartTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#6A0DAD",
  },
};

export default Dashboard;
