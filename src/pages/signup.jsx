// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Signup = () => {
//   const [fullName, setFullName] = useState("");
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [repeatPassword, setRepeatPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSignup = (e) => {
//     e.preventDefault();
//     if (password !== repeatPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     console.log("Admin Signup:", { fullName, phone, email, password });
//     alert("Signup successful!");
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
//           width: "450px",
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
//           Admin Signup
//         </h2>

//         <form onSubmit={handleSignup}>
//           <div style={{ marginBottom: "20px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Full Name</label>
//             <input
//               type="text"
//               placeholder="Enter your full name"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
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

//           <div style={{ marginBottom: "20px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Phone Number</label>
//             <input
//               type="tel"
//               placeholder="Enter your phone number"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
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

//           <div style={{ marginBottom: "20px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Password</label>
//             <input
//               type="password"
//               placeholder="Create your password"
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

//           <div style={{ marginBottom: "25px", textAlign: "left" }}>
//             <label style={{ fontWeight: "600", color: "#444" }}>Repeat Password</label>
//             <input
//               type="password"
//               placeholder="Repeat your password"
//               value={repeatPassword}
//               onChange={(e) => setRepeatPassword(e.target.value)}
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
//             Sign Up
//           </button>
//         </form>

//         <p style={{ marginTop: "20px", fontSize: "14px", color: "#666" }}>
//           Already have an account?{" "}
//           <span
//             onClick={() => navigate("/")}
//             style={{
//               color: "#7b1fa2",
//               fontWeight: "600",
//               cursor: "pointer",
//             }}
//           >
//             Login
//           </span>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Signup;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Admin Signup:", { fullName, email,phone,password, confirmPassword });
    navigate("/login");
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #d1c4e9, #b39ddb)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          width: "360px", // smaller width for compact look
          backgroundColor: "#fff",
          padding: "30px 35px", // reduced padding
          borderRadius: "18px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            color: "#6a1b9a",
            marginBottom: "10px",
            fontWeight: "700",
          }}
        >
          SwitchUp
        </h1>
        <h2
          style={{
            fontSize: "20px",
            color: "#333",
            marginBottom: "25px",
            fontWeight: "600",
          }}
        >
          Admin Signup
        </h2>

        <form onSubmit={handleSignup}>
          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", color: "#444" }}>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                marginTop: "6px",
                fontSize: "14px",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", color: "#444" }}>Email</label>
            <input
              type="Email"
              placeholder="Enter your Email"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                marginTop: "6px",
                fontSize: "14px",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", color: "#444" }}>Phone Number</label>
            <input
              type="tell"
              placeholder="phone number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                marginTop: "6px",
                fontSize: "14px",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "15px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", color: "#444" }}>Password</label>
            <input
              type="password"
              placeholder="Create your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                marginTop: "6px",
                fontSize: "14px",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label style={{ fontWeight: "600", color: "#444" }}>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ccc",
                borderRadius: "8px",
                marginTop: "6px",
                fontSize: "14px",
              }}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              background: "linear-gradient(90deg, #7b1fa2, #9c27b0)",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            Sign Up
          </button>
        </form>

        <p style={{ marginTop: "15px", fontSize: "14px", color: "#666" }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            style={{
              color: "#7b1fa2",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;

