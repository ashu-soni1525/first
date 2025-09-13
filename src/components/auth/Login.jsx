// import React, { useState, useContext } from "react";
// import { AuthContext } from "../../context/AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// const Login = () => {
//   const { login } = useContext(AuthContext);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!email || !password) {
//       setError("All fields are required!");
//       return;
//     }
//     if (!/\S+@\S+\.\S+/.test(email)) {
//       setError("Enter a valid email!");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:3004/postApi/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (res.ok) {
//         // Context me user save karo
//         login(data.user);  // AuthContext me user save hoga
//         navigate("/");     // home page redirect
//       } else {
//         setError(data.message || "Invalid credentials!");
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       setError("Something went wrong. Please try again!");
//     }
//   };

//   return (
//     <div className="container-fluid vh-100 d-flex align-items-center justify-content-center">
//       <div className="row w-100">
//         <div className="col-md-6 p-5">
//           <h2 className="fw-bold mb-3">Welcome Back!</h2>
//           <p className="text-muted">Login to access your account</p>
//           {error && <div className="alert alert-danger">{error}</div>}
//           <form onSubmit={handleSubmit}>
//             <div className="mb-3">
//               <label>Email Address</label>
//               <input
//                 type="email"
//                 className="form-control"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Enter your email"
//               />
//             </div>
//             <div className="mb-3">
//               <label>Password</label>
//               <input
//                 type="password"
//                 className="form-control"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter your password"
//               />
//             </div>
//             <button type="submit" className="btn btn-primary w-100">
//               Login
//             </button>
//           </form>
//           <p className="mt-3">
//             Don’t have an account? <Link to="/register">Register</Link>
//           </p>
//         </div>
//         <div className="col-md-6 bg-light d-flex align-items-center justify-content-center">
//           <h1 className="text-primary fw-bold">🚀 AI Chat Platform</h1>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;


// src/components/auth/Login.jsx
import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const { login, user } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Redirect once user is set
  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) return setError("All fields are required!");
    if (!/\S+@\S+\.\S+/.test(email)) return setError("Enter a valid email!");

    try {
      const res = await fetch("http://localhost:3004/postApi/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // add credentials: 'include' if your API sets httpOnly cookies
        // credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Expecting { user, token? } from your API.
        // If API returns only token, create a minimal user object.
        const userData = data.user ?? { email, token: data.token };
        if (!userData) {
          setError("Invalid response from server.");
          return;
        }
        login(userData); // ✅ set in context + localStorage
        // No need to call navigate here; useEffect above will handle it.
      } else {
        setError(data.message || "Invalid credentials!");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again!");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100">
        <div className="col-md-6 p-5">
          <h2 className="fw-bold mb-3">Welcome Back!</h2>
          <p className="text-muted">Login to access your account</p>
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Email Address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </form>

          <p className="mt-3">
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
        </div>

        <div className="col-md-6 bg-light d-flex align-items-center justify-content-center">
          <h1 className="text-primary fw-bold">🚀 AI Chat Platform</h1>
        </div>
      </div>
    </div>
  );
};

export default Login;
