import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { mockFunds } from "../services/mockApi.js"; 
import toast from "react-hot-toast";

export default function ManageFunds() {
  const navigate = useNavigate();
  const [funds, setFunds] = useState(mockFunds);
  const [newFund, setNewFund] = useState({
    name: "",
    category: "",
    risk: "",
    returns: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    tempErrors.name = newFund.name ? "" : "Fund Name is required.";
    tempErrors.category = newFund.category ? "" : "Category is required.";
    
    // Basic number validation for returns (if field is touched)
    if (newFund.returns && isNaN(Number(newFund.returns))) {
        tempErrors.returns = "Must be a number.";
    }

    setErrors(tempErrors);
    return Object.values(tempErrors).every(x => x === "");
  };
  
  const addFund = () => {
    if (!validate()) {
        toast.error("Please fill required fields correctly.");
        return;
    }

    const updated = [
      ...funds,
      { 
        ...newFund, 
        id: funds.length + 1, 
        navHistory: [100, 102, 104],
        aum: "₹0 Cr" // Default value
      },
    ];

    setFunds(updated);
    toast.success("Fund Added Successfully (Demo)");
    
    // Reset form and errors
    setNewFund({ name: "", category: "", risk: "", returns: "" });
    setErrors({});
  };

  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      <Button onClick={() => navigate("/admin")} sx={{ mb: 2 }}>
        ← Back to Admin Hub
      </Button>

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Fund Data Management
      </Typography>

      <Paper elevation={3} sx={{ p: 4, mt: 2 }}>
        <Typography variant="h6" gutterBottom>Add New Fund</Typography>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Fund Name"
              fullWidth
              value={newFund.name}
              onChange={(e) => setNewFund({ ...newFund, name: e.target.value })}
             required
             error={!!errors.name}
             helperText={errors.name}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Category (Equity/Debt/Hybrid)"
              fullWidth
              value={newFund.category}
              onChange={(e) => setNewFund({ ...newFund, category: e.target.value })}
             required
             error={!!errors.category}
             helperText={errors.category}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Risk (High/Moderate/Low)"
              fullWidth
              value={newFund.risk}
              onChange={(e) => setNewFund({ ...newFund, risk: e.target.value })}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Returns (%)"
              fullWidth
              value={newFund.returns}
              onChange={(e) => setNewFund({ ...newFund, returns: e.target.value })}
             error={!!errors.returns}
             helperText={errors.returns}
            />
          </Grid>
        </Grid>

        <Button 
            variant="contained" 
            sx={{ mt: 3, bgcolor: '#00e5ff', color: '#000', fontWeight: 'bold' }} 
            onClick={addFund}
        >
          Add Fund to Database
        </Button>
      </Paper>

      <Box sx={{ mt: 5 }}>
        <Typography variant="h6">Current Funds in Database:</Typography>
        <ul>
            {funds.map((f, index) => (
                <li key={f.id} style={{ margin: '10px 0', fontSize: '1.1rem' }}>
                    <strong>{f.name}</strong> - {f.category} ({f.returns}%)
                </li>
            ))}
        </ul>
      </Box>
    </Container>
  );
}