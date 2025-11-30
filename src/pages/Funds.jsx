import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Grid,
  Chip,
  Stack,
  Card,
  CardContent,
  Button,
  Box
} from "@mui/material";
import { getFunds } from "../services/mockApi";
import { useThemeContext } from "../context/ThemeContext";
import FundSkeleton from "../components/FundSkeleton";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Funds() {
  const [funds, setFunds] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const { mode } = useThemeContext();
  const navigate = useNavigate();

  const filters = ["All", "Equity", "Hybrid", "Debt"];

  // Fetch funds
  useEffect(() => {
    getFunds().then((data) => {
      setTimeout(() => setFunds(data), 700);
    });
  }, []);

  // Loading skeletons
  if (!funds) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background:
            mode === "light"
              ? "#f4f6f9"
              : "linear-gradient(135deg, #0a0f2d, #071b3b)",
          pt: 10
        }}
      >
        <Container>
          <Typography variant="h4" sx={{ mb: 4, textAlign: "center" }}>
            Mutual Funds Explorer
          </Typography>

          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Grid item xs={12} sm={6} md={4} key={n}>
                <FundSkeleton />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    );
  }

  const filteredFunds = funds.filter((f) => {
    const s = f.name.toLowerCase().includes(search.toLowerCase());
    const c = filter === "All" || f.category === filter;
    return s && c;
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          mode === "light"
            ? "#f4f6f9"
            : "linear-gradient(135deg, #0a0f2d, #071b3b)",
        pt: 10,
        pb: 10
      }}
    >
      <Container>
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            color: mode === "light" ? "#0a0f2d" : "#00e5ff",
            mb: 2
          }}
        >
          Mutual Funds Explorer
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            mb: 4,
            color: mode === "light" ? "#333" : "#cfd8dc"
          }}
        >
          Search, compare, and invest in top-performing funds
        </Typography>

        {/* SEARCH */}
        <TextField
          fullWidth
          label="Search funds..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          variant="outlined"
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: mode === "light" ? "#1976d2" : "#00e5ff",
              }
            }
          }}
        />

        {/* FILTER CHIPS */}
        <Stack direction="row" spacing={1} sx={{ mb: 4, justifyContent: "center" }}>
          {filters.map((f) => (
            <Chip
              key={f}
              label={f}
              clickable
              onClick={() => setFilter(f)}
              sx={{
                bgcolor:
                  filter === f
                    ? mode === "light"
                      ? "#1976d2"
                      : "#00e5ff"
                    : mode === "light"
                    ? "#e0e0e0"
                    : "#263238",
                color: filter === f ? "#fff" : mode === "light" ? "#000" : "#fff"
              }}
            />
          ))}
        </Stack>

        {/* FUND CARDS */}
        <Grid container spacing={3}>
          {filteredFunds.map((fund) => (
            <Grid item xs={12} sm={6} md={4} key={fund.id}>
              <Card
                className={
                  mode === "light" ? "glow-card-light" : "glow-card-dark"
                }
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: mode === "light" ? "#1976d2" : "#00e5ff"
                    }}
                  >
                    {fund.name}
                  </Typography>

                  <Typography sx={{ color: "text.secondary" }}>
                    Category: {fund.category}
                  </Typography>
                  <Typography sx={{ color: "text.secondary" }}>
                    Risk: {fund.risk}
                  </Typography>
                  <Typography sx={{ color: "text.secondary" }}>
                    Returns: {fund.returns}%
                  </Typography>

                  <Button
                    variant="contained"
                    className={
                      mode === "light"
                        ? "glow-button-light"
                        : "glow-button-dark"
                    }
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={() => navigate(`/fund/${fund.id}`)}
                  >
                    View
                  </Button>

                  <Button
                    variant="contained"
                    sx={{
                      mt: 2,
                      bgcolor: mode === "light" ? "#1de9b6" : "#00e5ff",
                      color: "#000"
                    }}
                  >
                    Invest Now
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}