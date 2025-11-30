import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
} from "@mui/material";

export default function FundComparisonTable({ funds }) {
  // Define the metrics you want to compare
  const metrics = [
    { label: "Category", key: "category" },
    { label: "Risk Level", key: "risk" },
    { label: "Last Year Return (%)", key: "returns" },
    { label: "AUM", key: "aum" }, // Asset Under Management (from mockApi)
    { label: "Fund Manager", key: "manager" }, // New mock data field
  ];

  if (!funds || funds.length === 0) {
    return (
      <Typography variant="body1" color="text.secondary" sx={{ mt: 3, textAlign: "center" }}>
        Select funds to compare.
      </Typography>
    );
  }

  return (
    <Box sx={{ overflowX: "auto" }}>
      <TableContainer component={Paper} elevation={3} sx={{ mt: 3 }}>
        <Table sx={{ minWidth: 650 }} aria-label="fund comparison table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>Metric</TableCell>
              {funds.map((fund) => (
                <TableCell key={fund.id} sx={{ fontWeight: "bold", color: "primary.main" }}>
                  {fund.name}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {metrics.map((metric) => (
              <TableRow key={metric.key}>
                <TableCell component="th" scope="row">
                  <Typography fontWeight="medium">{metric.label}</Typography>
                </TableCell>
                {funds.map((fund) => (
                  <TableCell key={fund.id}>
                    {fund[metric.key] || "N/A"}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}