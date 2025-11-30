import React from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";
import { useThemeContext } from "../context/ThemeContext";

export default function FundCard({ fund, onView, onInvest }) {
  const { mode } = useThemeContext();

  return (
    <Card className={mode === "light" ? "glow-card-light" : "glow-card-dark"}>
      <CardContent>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: mode === "light" ? "#1976d2" : "#00e5ff",
          }}
        >
          {fund.name}
        </Typography>

        <Typography color="text.secondary">Category: {fund.category}</Typography>
        <Typography color="text.secondary">Risk: {fund.risk}</Typography>
        <Typography color="text.secondary">Returns: {fund.returns}%</Typography>

        <Button
          className={mode === "light" ? "glow-button-light" : "glow-button-dark"}
          fullWidth
          sx={{ mt: 2 }}
          onClick={onView}
        >
          View
        </Button>

        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 2,
            bgcolor: mode === "light" ? "#1de9b6" : "#00e5ff",
            color: "#000",
          }}
          onClick={onInvest}
        >
          Invest Now
        </Button>
      </CardContent>
    </Card>
  );
}