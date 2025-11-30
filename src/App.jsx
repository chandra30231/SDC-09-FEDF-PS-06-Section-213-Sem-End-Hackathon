import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { Box } from "@mui/material";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Funds from "./pages/Funds";
import FundDetails from "./pages/FundDetails";
import Investments from "./pages/Investments";
import SipCalculator from "./pages/SipCalculator";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Compare from "./pages/Compare"; // New Page

// Admin Pages
import Admin from "./pages/Admin";
import ManageFunds from "./pages/ManageFunds";
import EducationContentManager from "./pages/EducationContentManager";
import FundRecommender from "./pages/FundRecommender";
import MarketTrends from "./pages/MarketTrends";

// Context
import { useUser } from "./context/UserContext";

// Notification Library
import { Toaster } from "react-hot-toast";

// The full MUI App wrapper
export default function App() {
  const { user } = useUser();
  const navigate = useNavigate();

  // Middleware function for protected routes
  const ProtectedRoute = ({ element }) => {
    if (!user) {
      navigate("/login");
      return null;
    }
    return element;
  };

  // Middleware for Admin routes
  const AdminRoute = ({ element }) => {
    if (!user || user.role !== "admin") {
      navigate("/");
      return null;
    }
    return element;
  };
  
  return (
    // Box sets up a flex container for min-height styling
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      {/* Main Content Area: flexGrow allows content to push footer down */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/fund/:id" element={<FundDetails />} />
          <Route path="/sip" element={<SipCalculator />} />
          <Route path="/compare" element={<Compare />} />

          {/* User Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route path="/profile" element={<ProtectedRoute element={<Profile />} />} />
          <Route path="/investments" element={<ProtectedRoute element={<Investments />} />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminRoute element={<Admin />} />} />
          <Route path="/admin/funds" element={<AdminRoute element={<ManageFunds />} />} />
          <Route path="/admin/content" element={<AdminRoute element={<EducationContentManager />} />} />
          <Route path="/admin/recommend" element={<AdminRoute element={<FundRecommender />} />} />
          <Route path="/admin/trends" element={<AdminRoute element={<MarketTrends />} />} />

          {/* Catch-all route */}
          <Route path="*" element={<Home />} /> 
        </Routes>
      </Box>

      <Footer />
      <Toaster position="top-center" />
    </Box>
  );
}