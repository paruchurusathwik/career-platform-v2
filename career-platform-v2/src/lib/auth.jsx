// src/lib/auth.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

// ----------------------------------------
// AUTH PROVIDER
// ----------------------------------------
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cp_user"));
    } catch {
      return null;
    }
  });

  // Persist user in localStorage
  useEffect(() => {
    if (user) localStorage.setItem("cp_user", JSON.stringify(user));
    else localStorage.removeItem("cp_user");
  }, [user]);

  // ----------------------------------------
  // LOGIN (MongoDB Backend)
  // ----------------------------------------
  const login = async (email, password) => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!data.ok) {
        return { ok: false, msg: data.msg };
      }

      setUser(data.user);
      return { ok: true };

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      return { ok: false, msg: "Server error. Please try again." };
    }
  };

  // ----------------------------------------
  // LOGOUT
  // ----------------------------------------
  const logout = () => {
    setUser(null);
    localStorage.removeItem("cp_user");
  };

  // ----------------------------------------
  // CONTEXT VALUE
  // ----------------------------------------
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ----------------------------------------
// useAuth HOOK  (THIS WAS MISSING → ERROR FIXED!)
// ----------------------------------------
export function useAuth() {
  return useContext(AuthContext);
}
