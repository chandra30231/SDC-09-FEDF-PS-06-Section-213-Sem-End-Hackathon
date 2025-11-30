// src/pages/MyInvestments.jsx
import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Box
} from "@mui/material";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function MyInvestments() {
  const [list, setList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("investments") || "[]");
    setList(saved);
  }, []);

  const remove = (id) => {
    const updated = list.filter((i) => i.id !== id);
    setList(updated);
    localStorage.setItem("investments", JSON.stringify(updated));
    toast.success("Investment Removed!");
  };

  if (!list.length) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h4" gutterBottom>
          My Investments
        </Typography>

        <Typography sx={{ mt: 3 }} color="text.secondary">
          No investments found.
        </Typography>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => navigate("/funds")}
        >
          Explore Funds
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        My Investments
      </Typography>

      <Grid container spacing={3}>
        {list.map((fund) => (
          <Grid item xs={12} sm={6} md={4} key={fund.id}>
            <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600}>
                  {fund.name}
                </Typography>

                <Typography color="text.secondary">
                  Category: {fund.category}
                </Typography>

                <Typography color="text.secondary">
                  Risk: {fund.risk}
                </Typography>

                <Typography color="text.secondary">
                  Returns: {fund.returns}%
                </Typography>

                <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                  <Button
                    variant="outlined"
                    onClick={() => navigate(`/fund/${fund.id}`)}
                  >
                    View
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => remove(fund.id)}
                  >
                    Remove
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
