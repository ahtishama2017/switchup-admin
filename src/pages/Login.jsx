// import React, { useState } from "react";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();
//     console.log("Admin Login:", { email, password });
//   };

//   return (
//     <div
//       style={{
//         height: "100vh",
//         width: "100%",
//         backgroundColor: "#f3e8ff", // light purple (same theme)
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         fontFamily: "'Poppins', sans-serif",
//       }}
//     >
//       <div
//         style={{
//           width: "420px",
//           backgroundColor: "#fff",
//           padding: "40px 50px",
//           borderRadius: "16px",
//           boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
//           textAlign: "center",
//         }}
//       >
//         <h1
//           style={{
//             fontSize: "32px",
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
//           Admin Login
//         </h2>

//         <form onSubmit={handleLogin}>
//           <div style={{ marginBottom: "20px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Email</label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 border: "1px solid #ccc",
//                 borderRadius: "8px",
//                 marginTop: "6px",
//                 fontSize: "15px",
//               }}
//               required
//             />
//           </div>

//           <div style={{ marginBottom: "25px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Password</label>
//             <input
//               type="password"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 border: "1px solid #ccc",
//                 borderRadius: "8px",
//                 marginTop: "6px",
//                 fontSize: "15px",
//               }}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             style={{
//               width: "100%",
//               backgroundColor: "#7b1fa2",
//               color: "white",
//               border: "none",
//               padding: "12px",
//               borderRadius: "8px",
//               fontSize: "16px",
//               fontWeight: "bold",
//               cursor: "pointer",
//             }}
//           >
//             Login
//           </button>
//         </form>

//         <p style={{ marginTop: "20px", fontSize: "14px", color: "#666" }}>
//           Need help?{" "}
//           <a
//             href="#"
//             style={{ color: "#7b1fa2", textDecoration: "none", fontWeight: "600" }}
//           >
//             Contact Support
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     console.log("Admin Login:", { email, password });
//     navigate("/home");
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
//           Admin Login
//         </h2>

//         <form onSubmit={handleLogin}>
//           <div style={{ marginBottom: "20px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Email</label>
//             <input
//               type="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 border: "1px solid #ccc",
//                 borderRadius: "8px",
//                 marginTop: "6px",
//                 fontSize: "15px",
//               }}
//               required
//             />
//           </div>

//           <div style={{ marginBottom: "25px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Password</label>
//             <input
//               type="password"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               style={{
//                 width: "100%",
//                 padding: "12px",
//                 border: "1px solid #ccc",
//                 borderRadius: "8px",
//                 marginTop: "6px",
//                 fontSize: "15px",
//               }}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             style={{
//               width: "100%",
//               background: "linear-gradient(90deg, #7b1fa2, #9c27b0)",
//               color: "white",
//               border: "none",
//               padding: "12px",
//               borderRadius: "8px",
//               fontSize: "16px",
//               fontWeight: "bold",
//               cursor: "pointer",
//               boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//             }}
//           >
//             Login
//           </button>
//         </form>

//         <p style={{ marginTop: "20px", fontSize: "14px", color: "#666" }}>
//           Need help?{" "}
//           <a
//             href="#"
//             style={{
//               color: "#7b1fa2",
//               textDecoration: "none",
//               fontWeight: "600",
//             }}
//           >
//             Contact Support
//           </a>
//         </p>

//         <p style={{ marginTop: "15px", fontSize: "14px", color: "#666" }}>
//           Don’t have an account?{" "}
//           <span
//             onClick={() => navigate("/signup")}
//             style={{
//               color: "#7b1fa2",
//               fontWeight: "600",
//               cursor: "pointer",
//             }}
//           >
//             Sign up
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;



// 


// 


// 


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login({ setIsLoggedIn }) {
//   const [usernameOrEmail, setUsernameOrEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     const ADMIN_USERNAME = "admin";
//     const ADMIN_PASSWORD = "admin123";

//     if (
//       (usernameOrEmail === ADMIN_USERNAME ||
//         usernameOrEmail === `${ADMIN_USERNAME}@example.com`) &&
//       password === ADMIN_PASSWORD
//     ) {
//       localStorage.setItem("isLoggedIn", "true");
//       setIsLoggedIn(true);
//       navigate("/home");
//     } else {
//       alert("Access Denied! Only admin can login.");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h1 style={styles.title}>SwitchUp</h1>
//         <h2 style={styles.subtitle}>Admin Login</h2>

//         <form onSubmit={handleLogin} style={{ width: "100%" }}>
//           <label style={styles.label}>Username or Email</label>
//           <input
//             type="text"
//             placeholder="admin or admin@example.com"
//             value={usernameOrEmail}
//             onChange={(e) => setUsernameOrEmail(e.target.value)}
//             style={styles.input}
//             required
//           />

//           <label style={styles.label}>Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={styles.input}
//             required
//           />

//           <button type="submit" style={styles.loginButton}>
//             Login
//           </button>
//         </form>

//         <p style={{ marginTop: 12, color: "#666", fontWeight: 500 }}>
//           🔒 Only Admin is allowed to access this panel.
//         </p>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     height: "100vh",
//     width: "100vw",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "linear-gradient(135deg, #d1c4e9, #b39ddb)",
//     fontFamily: "'Poppins', sans-serif",
//   },
//   card: {
//     width: 420,
//     backgroundColor: "#fff",
//     padding: "40px 50px",
//     borderRadius: 20,
//     boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//     textAlign: "center",
//   },
//   title: { fontSize: 36, color: "#6a1b9a", marginBottom: 6, fontWeight: 700 },
//   subtitle: { fontSize: 22, color: "#333", marginBottom: 20, fontWeight: 600 },
//   label: { display: "block", textAlign: "left", fontWeight: 600, color: "#444", marginBottom: 6 },
//   input: { width: "100%", padding: 12, border: "1px solid #ccc", borderRadius: 8, marginBottom: 16, fontSize: 15 },
//   loginButton: { width: "100%", background: "linear-gradient(90deg, #7b1fa2, #9c27b0)", color: "white", border: "none", padding: 12, borderRadius: 8, fontSize: 16, fontWeight: "bold", cursor: "pointer" },
// };

// export default Login;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login({ setIsLoggedIn }) {
//   const [usernameOrEmail, setUsernameOrEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     const ADMIN_USERNAME = "admin";
//     const ADMIN_PASSWORD = "admin123";

//     // Check credentials
//     if (
//       (usernameOrEmail === ADMIN_USERNAME ||
//         usernameOrEmail === `${ADMIN_USERNAME}@example.com`) &&
//       password === ADMIN_PASSWORD
//     ) {
//       localStorage.setItem("isLoggedIn", "true");
//       setIsLoggedIn(true);
//       navigate("/dashboard"); // login success -> dashboard
//     } else {
//       alert("Access Denied! Only admin can login.");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h1 style={styles.title}>SwitchUp</h1>
//         <h2 style={styles.subtitle}>Admin Login</h2>

//         <form onSubmit={handleLogin} style={{ width: "100%" }}>
//           <label style={styles.label}>Username or Email</label>
//           <input
//             type="text"
//             placeholder="admin or admin@example.com"
//             value={usernameOrEmail}
//             onChange={(e) => setUsernameOrEmail(e.target.value)}
//             style={styles.input}
//             required
//           />

//           <label style={styles.label}>Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             style={styles.input}
//             required
//           />

//           <button type="submit" style={styles.loginButton}>
//             Login
//           </button>
//         </form>

//         <p style={{ marginTop: 12, color: "#666", fontWeight: 500 }}>
//           🔒 Only Admin is allowed to access this panel.
//         </p>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     minHeight: "100vh", // ensures full screen even on small screens
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: "20px", // makes it flexible on smaller screens
//     background: "linear-gradient(135deg, #d1c4e9, #b39ddb)",
//     fontFamily: "'Poppins', sans-serif",
//   },
//   card: {
//     maxWidth: 420,
//     width: "100%",
//     backgroundColor: "#fff",
//     padding: "40px 30px",
//     borderRadius: 20,
//     boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
//     textAlign: "center",
//   },
//   title: { fontSize: 36, color: "#6a1b9a", marginBottom: 6, fontWeight: 700 },
//   subtitle: { fontSize: 22, color: "#333", marginBottom: 20, fontWeight: 600 },
//   label: { display: "block", textAlign: "left", fontWeight: 600, color: "#444", marginBottom: 6 },
//   input: { width: "100%", padding: 12, border: "1px solid #ccc", borderRadius: 8, marginBottom: 16, fontSize: 15 },
//   loginButton: { width: "100%", background: "linear-gradient(90deg, #7b1fa2, #9c27b0)", color: "white", border: "none", padding: 12, borderRadius: 8, fontSize: 16, fontWeight: "bold", cursor: "pointer" },
// };

// export default Login;



// 


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LOGIN_MUTATION } from "../graphql/mutation";
import { useMutation } from "@apollo/client";

function Login({ setIsLoggedIn }) {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const [userLogin, { loading }] = useMutation(LOGIN_MUTATION);

  const handleLogin = async (e) => {
    e.preventDefault();
    // const ADMIN_USERNAME = "admin";
    // const ADMIN_PASSWORD = "admin123";

    // if (
    //   (usernameOrEmail === ADMIN_USERNAME ||
    //     usernameOrEmail === `${ADMIN_USERNAME}@example.com`) &&
    //   password === ADMIN_PASSWORD
    // ) {
    //   localStorage.setItem("isLoggedIn", "true");
    //   setIsLoggedIn(true);
    //   navigate("/dashboard");
    // } else {
    //   alert("Access Denied! Only admin can login.");
    // }

    try {
      const { data } = await userLogin({
        variables: {
          email: usernameOrEmail,
          password: password,
        },
      });

      if (data?.userLogin?.token) {
        localStorage.setItem("token", data.userLogin.token);
        localStorage.setItem("isLoggedIn", "true");
        setIsLoggedIn(true);
        navigate("/dashboard");
      } else {
        alert("Invalid login credentials!");
      }
    } catch (err) {
      console.error("Login error:", err);
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.card}>
        <h1 style={styles.title}>SwitchUp</h1>
        <h2 style={styles.subtitle}>Admin Login</h2>

        <form onSubmit={handleLogin} style={{ width: "100%" }}>
          <label style={styles.label}>Username or Email</label>
          <input
            type="text"
            placeholder="admin or admin@example.com"
            value={usernameOrEmail}
            onChange={(e) => setUsernameOrEmail(e.target.value)}
            style={styles.input}
            required
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.loginButton}>
            Login
          </button>
        </form>

        <p style={{ marginTop: 12, color: "#666", fontWeight: 500 }}>
          🔒 Only Admin is allowed to access this panel.
        </p>
      </div>
    </div>
  );
}

const styles = {
  outerContainer: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #d1c4e9, #b39ddb)",
    fontFamily: "'Poppins', sans-serif",
    overflow: "hidden",
  },
  card: {
    width: 420,
    backgroundColor: "#fff",
    padding: "40px 50px",
    borderRadius: 20,
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
    textAlign: "center",
    position: "relative",
  },
  title: { fontSize: 36, color: "#6a1b9a", marginBottom: 6, fontWeight: 700 },
  subtitle: { fontSize: 22, color: "#333", marginBottom: 20, fontWeight: 600 },
  label: {
    display: "block",
    textAlign: "left",
    fontWeight: 600,
    color: "#444",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    padding: 12,
    border: "1px solid #ccc",
    borderRadius: 8,
    marginBottom: 16,
    fontSize: 15,
    transition: "all 0.2s ease",
  },
  loginButton: {
    width: "100%",
    background: "linear-gradient(90deg, #7b1fa2, #9c27b0)",
    color: "white",
    border: "none",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
};

export default Login;
