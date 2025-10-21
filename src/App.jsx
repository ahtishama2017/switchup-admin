// import React from "react";
// import Login from "./pages/Login";

// function App() {
//   return (
//     <div style={{ height: "100vh", width: "100vw", margin: 0, padding: 0 }}>
//       <Login />
//     </div>
//   );
// }

// export default App;

// 



// 

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/home" element={<Dashboard />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// 






// pages/Login.jsx




// 


// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import ProductListing from "./pages/ProductListing";
// import Finance from "./pages/Finance";
// import UserManagement from "./pages/UserManagement";
// import Settings from "./pages/Settings";
// import ContactSupport from "./pages/ContactSupport";

// const App = () => {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Check login status from localStorage
//   useEffect(() => {
//     const storedLogin = localStorage.getItem("isLoggedIn");
//     if (storedLogin === "true") {
//       setIsLoggedIn(true);
//     }
//   }, []);

//   return (
//     <Router>
//       <Routes>
//         {/* Login Route */}
//         <Route
//           path="/"
//           element={
//             isLoggedIn ? (
//               <Navigate to="/dashboard" replace />
//             ) : (
//               <Login setIsLoggedIn={setIsLoggedIn} />
//             )
//           }
//         />

//         {/* Protected Routes */}
//         {isLoggedIn && (
//           <>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/product-listing" element={<ProductListing />} />
//             <Route path="/finance" element={<Finance />} />
//             <Route path="/user-management" element={<UserManagement />} />
//             <Route path="/settings" element={<Settings />} />
//             <Route path="/contact-support" element={<ContactSupport />} />
//           </>
//         )}

//         {/* Default: redirect unknown paths */}
//         <Route
//           path="*"
//           element={<Navigate to={isLoggedIn ? "/dashboard" : "/"} replace />}
//         />
//       </Routes>
//     </Router>
//   );
// };

// export default App;



// 



// 



import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ProductListing from "./pages/ProductListing";
import UserManagement from "./pages/UserManagement";
import Settings from "./pages/Settings";
import AdminLayout from "./layouts/Adminlayout";
import Finance from "./pages/finance";
import UserMessages from "./pages/UserMessages"; 
import Profile from "./pages/Profile"; 

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <Router>
      {!isLoggedIn ? (
        <Routes>
          <Route path="/" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        </Routes>
      ) : (
        <Routes>
          <Route
            path="/home"
            element={
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            }
          />
          <Route
            path="/product-listing"
            element={
              <AdminLayout>
                <ProductListing />
              </AdminLayout>
            }
          />
          <Route
            path="/finance"
            element={
              <AdminLayout>
                <Finance />
              </AdminLayout>
            }
          />
          <Route
            path="/user-management"
            element={
              <AdminLayout>
                <UserManagement />
              </AdminLayout>
            }
          />
          <Route
            path="/user-messages"
            element={
              <AdminLayout>
                <UserMessages />
              </AdminLayout>
            }
          />
          <Route
            path="/settings"
            element={
              <AdminLayout>
                <Settings />
              </AdminLayout>
            }
          />
          <Route
            path="/profile"
            element={
              <AdminLayout>
                <Profile />
              </AdminLayout>
            }
          />
          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
