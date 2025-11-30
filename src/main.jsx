import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

// GLOBAL STYLES (Keep the MUI styles, remove Tailwind setup if present)
import "./styles.css";

// Context Providers
import { UserProvider } from "./context/UserContext";
// ✅ FIXED: Using named import
import { ThemeProviderCustom } from "./context/ThemeContext"; 

// Toast notifications
import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProviderCustom>
        <UserProvider>
          <App />
        </UserProvider>
      </ThemeProviderCustom>
    </BrowserRouter>
  </React.StrictMode>
);