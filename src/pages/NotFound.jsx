import React from "react";
import { Container, Typography } from "@mui/material";

export default function NotFound() {
  return (
    <Container className="container" sx={{ textAlign: "center", mt: 10 }}>
      <Typography variant="h2">404</Typography>
      <Typography>Page not found</Typography>
    </Container>
  );
}