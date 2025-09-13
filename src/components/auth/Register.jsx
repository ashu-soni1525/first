import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validations
    if (!username || !email || !password || !confirmPassword) {
      setError("⚠️ All fields are required!");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("⚠️ Enter a valid email!");
      return;
    }
    if (password.length < 6) {
      setError("⚠️ Password must be at least 6 characters!");
      return;
    }
    if (password !== confirmPassword) {
      setError("⚠️ Passwords do not match!");
      return;
    }

    try {
      const res = await fetch("http://localhost:3004/postApi/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "❌ Registration failed");
        return;
      }

      setSuccess(data.message);
      setError("");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error(err);
      setError("❌ Server error, try again later!");
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100">
        <div className="col-md-6 p-5">
          <h2 className="fw-bold mb-3">Create Account</h2>
          <p className="text-muted">Join us and explore features</p>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
              />
            </div>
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
                placeholder="Enter password"
              />
            </div>
            <div className="mb-3">
              <label>Confirm Password</label>
              <input
                type="password"
                className="form-control"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
              />
            </div>
            <button type="submit" className="btn btn-success w-100">
              Register
            </button>
          </form>

          <p className="mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
        <div className="col-md-6 bg-light d-flex align-items-center justify-content-center">
          <h1 className="text-success fw-bold">🌟 Welcome to AI Chat</h1>
        </div>
      </div>
    </div>
  );
};

export default Register;
