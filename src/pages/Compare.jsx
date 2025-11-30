import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Button,
  Box,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import { getFunds } from "../services/mockApi";
import FundComparisonTable from "../components/FundComparisonTable";

export default function Compare() {
  const [availableFunds, setAvailableFunds] = useState([]);
  const [selectedFundIds, setSelectedFundIds] = useState([]);
  const MAX_FUNDS = 3;

  useEffect(() => {
    getFunds().then(setAvailableFunds);
  }, []);

  const handleFundChange = (index, id) => {
    const newSelectedIds = [...selectedFundIds];
    newSelectedIds[index] = id;
    setSelectedFundIds(newSelectedIds.filter(Boolean));
  };

  const fundsToCompare = availableFunds.filter((fund) =>
    selectedFundIds.includes(fund.id)
  );

  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
        Fund Comparison Tool 📊
      </Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
        Select up to 3 funds to compare their key metrics side-by-side.
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {Array.from({ length: MAX_FUNDS }).map((_, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <FormControl fullWidth>
              <InputLabel>Fund {index + 1}</InputLabel>
              <Select
                value={selectedFundIds[index] || ""}
                label={`Fund ${index + 1}`}
                onChange={(e) => handleFundChange(index, e.target.value)}
              >
                {availableFunds.map((fund) => (
                  <MenuItem
                    key={fund.id}
                    value={fund.id}
                    // Disable funds already selected
                    disabled={
                      selectedFundIds.includes(fund.id) &&
                      selectedFundIds[index] !== fund.id
                    }
                  >
                    {fund.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        ))}
      </Grid>

      {fundsToCompare.length > 0 && (
        <FundComparisonTable funds={fundsToCompare} />
      )}
    </Container>
  );
}