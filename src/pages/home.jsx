// import React from "react";
// import { useNavigate } from "react-router-dom";

// const Home = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     navigate("/login");
//   };

//   return (
//     <div
//       style={{
//         height: "100vh",
//         width: "100vw",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #d1c4e9, #b39ddb)",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       <div
//         style={{
//           width: "420px",
//           backgroundColor: "#fff",
//           padding: "40px 50px",
//           borderRadius: "20px",
//           boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//           textAlign: "center",
//         }}
//       >
//         <h1
//           style={{
//             fontSize: "36px",
//             color: "#6a1b9a",
//             marginBottom: "10px",
//             fontWeight: "700",
//           }}
//         >
//           SwitchUp
//         </h1>

//         <h2
//           style={{
//             fontSize: "22px",
//             color: "#333",
//             marginBottom: "30px",
//             fontWeight: "600",
//           }}
//         >
//           Dashboard
//         </h2>

//         <p style={{ color: "#555", fontSize: "15px", marginBottom: "25px" }}>
//           Welcome Admin 👋<br />
//           Manage users, view listings, or log out using the buttons below.
//         </p>

//         <button
//           onClick={() => navigate("/users")}
//           style={{
//             width: "100%",
//             background: "linear-gradient(90deg, #7b1fa2, #9c27b0)",
//             color: "white",
//             border: "none",
//             padding: "12px",
//             borderRadius: "8px",
//             fontSize: "16px",
//             fontWeight: "bold",
//             cursor: "pointer",
//             marginBottom: "15px",
//           }}
//         >
//           Manage Users
//         </button>

//         <button
//           onClick={() => navigate("/items")}
//           style={{
//             width: "100%",
//             background: "linear-gradient(90deg, #8e24aa, #ab47bc)",
//             color: "white",
//             border: "none",
//             padding: "12px",
//             borderRadius: "8px",
//             fontSize: "16px",
//             fontWeight: "bold",
//             cursor: "pointer",
//             marginBottom: "15px",
//           }}
//         >
//           View Items
//         </button>

//         <button
//           onClick={handleLogout}
//           style={{
//             width: "100%",
//             background: "linear-gradient(90deg, #e53935, #d32f2f)",
//             color: "white",
//             border: "none",
//             padding: "12px",
//             borderRadius: "8px",
//             fontSize: "16px",
//             fontWeight: "bold",
//             cursor: "pointer",
//           }}
//         >
//           Logout
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Home;


import React from "react";

const Home = () => {
  return (
    <div>
      <h1 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "20px" }}>Home</h1>
      <p>Welcome to the Home page!</p>
    </div>
  );
};

export default Home;
