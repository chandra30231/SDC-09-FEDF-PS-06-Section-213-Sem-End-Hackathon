import React from "react";
import { AppBar, Toolbar, Typography, Button, IconButton } from "@mui/material";
import { Link } from "react-router-dom";

// Theme toggling
import { useThemeContext } from "../context/ThemeContext";
import Brightness4Icon from "@mui/icons-material/Brightness4"; // moon
import Brightness7Icon from "@mui/icons-material/Brightness7"; // sun

// Role check
import { useUser } from "../context/UserContext"; // NEW IMPORT

export default function Header() {
  const { mode, toggleTheme } = useThemeContext();
  const { user } = useUser(); // NEW: Get user context

  // Condition for Admin access (assuming role "admin" for simplicity)
  const isAdmin = user && user.role === "admin";

  return (
    <AppBar position="sticky" color="primary" sx={{ px: 2 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Mutual Funds App
        </Typography>

        <Button color="inherit" component={Link} to="/">
          Home
        </Button>
        <Button color="inherit" component={Link} to="/funds">
          Funds
        </Button>
        {/* NEW LINK */}
        <Button color="inherit" component={Link} to="/compare">
          Compare
        </Button>
        <Button color="inherit" component={Link} to="/investments">
          My Investments
        </Button>
        <Button color="inherit" component={Link} to="/sip">
          SIP Calculator
        </Button>
        
        {/* CONDITIONAL ADMIN LINK */}
        {isAdmin && (
          <Button color="inherit" component={Link} to="/admin">
            Admin
          </Button>
        )}

        <Button color="inherit" component={Link} to="/profile">
          Profile
        </Button>

        {/* Theme Toggle */}
        <IconButton sx={{ ml: 1 }} onClick={toggleTheme} color="inherit">
          {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}