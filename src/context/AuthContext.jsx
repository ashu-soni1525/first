// import React, { createContext, useState, useEffect } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   // Load user from localStorage if already logged in
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const login = (email, password) => {
//     // Fake login validation
//     if (email === "test@test.com" && password === "123456") {
//       const userData = { email };
//       setUser(userData);
//       localStorage.setItem("user", JSON.stringify(userData));
//       return true;
//     }
//     return false;
//   };

//   const register = (email, password) => {
//     // Save dummy user (in real projects call API)
//     const userData = { email, password };
//     setUser(userData);
//     localStorage.setItem("user", JSON.stringify(userData));
//     return true;
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };




// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user on first mount
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  // ✅ Use this for REAL API-based login (expects a user object)
  const login = (userData) => {
    if (!userData || typeof userData !== "object") return;
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // (optional) Dev/fake login by credentials if you still need it somewhere
  const loginWithCredentials = (email, password) => {
    if (email === "test@test.com" && password === "123456") {
      const userData = { email };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = (email, password) => {
    const userData = { email };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithCredentials, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
