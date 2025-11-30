import React, { useState } from "react";
import { useUser } from "../context/UserContext";
import { Button, TextField, Paper, Container, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useUser();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("admin@mf.com"); 
  const [errors, setErrors] = useState({}); // State for validation errors

  const validate = () => {
    let tempErrors = {};
    tempErrors.name = name ? "" : "Name is required.";
    tempErrors.email = email && email.includes('@') ? "" : "Enter a valid email.";
    setErrors(tempErrors);
    return Object.values(tempErrors).every(x => x === "");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      // The UserContext will handle setting the role based on this email
      login({ name, email });
      
      // Redirect logic
      if (email === "admin@mf.com") {
          navigate("/admin");
      } else {
          navigate("/profile");
      }
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Paper sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          Login 🔑
        </Typography>

        {/* Admin Access Note */}
        <Box sx={{ 
            mb: 3, 
            p: 1.5, 
            bgcolor: 'warning.light', 
            borderRadius: 1, 
            color: 'black' 
        }}>
            <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
                💡 For Admin Access, please use: **admin@mf.com**
            </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Name (e.g., Jane Doe)"
            value={name}
            onChange={(e) => {
                setName(e.target.value);
                if (errors.name) validate(); // Re-validate on change
            }}
            sx={{ mb: 2 }}
             // ✅ LEVEL 5 VALIDATION: Add error props
             error={!!errors.name}
             helperText={errors.name}
          />

          <TextField
            fullWidth
            label="Email"
            value={email}
            onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) validate(); // Re-validate on change
            }}
            sx={{ mb: 2 }}
             // ✅ LEVEL 5 VALIDATION: Add error props
             error={!!errors.email}
             helperText={errors.email}
          />
          
          {/* Dummy password field for completeness, though login only uses email/name */}
          <TextField
            fullWidth
            type="password"
            label="Password (ignored in demo)"
            sx={{ mb: 2 }}
          />

          <Button type="submit" variant="contained" fullWidth>
            Login
          </Button>
        </form>
      </Paper>
    </Container>
  );
}