import React, { createContext, useContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load from localStorage when app loads
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  // Save to localStorage whenever user changes
  useEffect(() => {
    if (user) { 
      localStorage.setItem("user", JSON.stringify(user));
    }
  }, [user]);

  // Accepts data object which can contain a role
  const login = (data) => {
    // Check if the email is a special 'admin' email (e.g., admin@mf.com)
    const role = data.email === "admin@mf.com" ? "admin" : "investor";
    const userData = { ...data, role }; // Add role to user object

    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);