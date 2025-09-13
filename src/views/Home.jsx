// import React, { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// const Home = () => {
//   const { user, logout } = useContext(AuthContext);
//   const navigate = useNavigate();

//   // Chat start handler
//   const startChat = () => {
//     // yaha direct chat page pe navigate karenge
//     navigate("/chat", { state: { userName: user?.email } }); 
//   };

//   return (
//     <div className="container d-flex flex-column align-items-center justify-content-center min-vh-100">
//       <h1 className="fw-bold mb-4">🏠 Welcome to Home</h1>

//       {user ? (
//         <>
//           <p className="mb-4">
//             Hello, <b>{user.email}</b>
//           </p>

//           {/* Contact Admin Card */}
//           <div
//             className="contact-card text-center mb-4 p-4 shadow"
//             style={{
//               background: "#fff",
//               borderRadius: "20px",
//               maxWidth: "350px",
//               width: "100%",
//             }}
//           >
//             <h2 className="fw-bold mb-3" style={{ fontSize: "1.8rem" }}>
//               Contact Admin
//             </h2>
//             <button
//               className="btn contact-btn px-4 py-2 fw-semibold"
//               style={{
//                 background: "#0d6efd",
//                 color: "#fff",
//                 borderRadius: "50px",
//                 fontSize: "1.1rem",
//               }}
//               onClick={startChat}
//             >
//               Chat with Admin
//             </button>
//             <p className="text-muted mt-3" style={{ fontSize: "0.95rem" }}>
//               Please reach out to an administrator for assistance.
//             </p>
//           </div>

//           {/* Logout Button */}
//           <button
//             className="btn btn-danger"
//             onClick={() => {
//               logout();
//               navigate("/login");
//             }}
//           >
//             Logout
//           </button>
//         </>
//       ) : (
//         <p className="text-muted">Please login to continue</p>
//       )}
//     </div>
//   );
// };

// export default Home;



//new

import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Home = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Chat start handler: navigate to /chat and pass user state (optional)
  const startChat = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    // pass user info in state (ChatPage/Chat component will also fallback to AuthContext)
    navigate("/chat", {
      state: {
        username: user.name || user.email,
        customerId: user._id, // if available
      },
    });
  };

  return (
    <div className="container d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h1 className="fw-bold mb-4">🏠 Welcome to Home</h1>

      {user ? (
        <>
          <p className="mb-4">
            Hello, <b>{user.email || user.name}</b>
          </p>

          {/* Contact Admin Card */}
          <div
            className="contact-card text-center mb-4 p-4 shadow"
            style={{
              background: "#fff",
              borderRadius: "20px",
              maxWidth: "350px",
              width: "100%",
            }}
          >
            <h2 className="fw-bold mb-3" style={{ fontSize: "1.8rem" }}>
              Contact Admin
            </h2>
            <button
              className="btn contact-btn px-4 py-2 fw-semibold"
              style={{
                background: "#0d6efd",
                color: "#fff",
                borderRadius: "50px",
                fontSize: "1.1rem",
              }}
              onClick={startChat}
            >
              Chat with Admin
            </button>
            <p className="text-muted mt-3" style={{ fontSize: "0.95rem" }}>
              Please reach out to an administrator for assistance.
            </p>
          </div>

          {/* Logout Button */}
          <button
            className="btn btn-danger"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <p className="text-muted">Please login to continue</p>
      )}
    </div>
  );
};

export default Home;
