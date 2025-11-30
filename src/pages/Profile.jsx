import React, { useContext } from "react";
import { Container, Paper, Typography, Avatar, Button } from "@mui/material";
import { UserContext } from "../context/UserContext";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useContext(UserContext);

  return (
    <Container sx={{ mt: 6, textAlign: "center" }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Profile
      </Typography>

      {!user ? (
        <>
          <Typography variant="h6" sx={{ my: 3 }}>
            You are not logged in.
          </Typography>
          <Button variant="contained" component={Link} to="/login">
            Login
          </Button>
        </>
      ) : (
        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 3,
            maxWidth: 400,
            margin: "auto",
            textAlign: "center",
          }}
        >
          <Avatar
            sx={{
              width: 80,
              height: 80,
              margin: "auto",
              bgcolor: "primary.main",
              fontSize: 32,
            }}
          >
            {user.name?.charAt(0)?.toUpperCase() || "U"}
          </Avatar>

          <Typography variant="h5" sx={{ mt: 2 }}>
            {user.name}
          </Typography>

          <Typography sx={{ mt: 1 }}>Email: {user.email}</Typography>

          <Typography sx={{ mt: 1, mb: 3 }}>
            Role: {user.role || "Investor"}
          </Typography>

          <Button variant="contained" color="secondary" onClick={logout}>
            Logout
          </Button>
        </Paper>
      )}
    </Container>
  );
}