import React, { useState } from "react";
import { Container, Paper, Typography, TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import toast from "react-hot-toast";

export default function Signup() {
  const { login } = useUser();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }

    login({ name: form.name, email: form.email });
    toast.success("Account Created Successfully!");
    navigate("/profile");
  };

  return (
    <Container className="container">
      <Paper sx={{ p: 3, maxWidth: 400, margin: "40px auto" }}>
        <Typography variant="h5">Create Account</Typography>

        <form onSubmit={submit}>
          <TextField
            fullWidth
            label="Full Name"
            sx={{ mt: 2 }}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <TextField
            fullWidth
            label="Email"
            sx={{ mt: 2 }}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <TextField
            fullWidth
            type="password"
            label="Password"
            sx={{ mt: 2 }}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <Button variant="contained" fullWidth sx={{ mt: 3 }} type="submit">
            Sign Up
          </Button>
        </form>
      </Paper>
    </Container>
  );
}