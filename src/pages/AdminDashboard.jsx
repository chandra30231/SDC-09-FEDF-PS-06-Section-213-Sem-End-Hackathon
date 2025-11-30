import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { mockFunds } from "../services/mockApi";

export default function AdminDashboard() {
  const [funds, setFunds] = useState(mockFunds);
  const [newFund, setNewFund] = useState({
    name: "",
    category: "",
    risk: "",
    returns: "",
  });

  const addFund = () => {
    if (!newFund.name) return alert("Enter fund name.");

    const updated = [
      ...funds,
      { ...newFund, id: funds.length + 1, navHistory: [100, 102, 104] },
    ];

    setFunds(updated);
    alert("Fund added (demo only)");
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">Admin Dashboard</Typography>

      <Card sx={{ p: 3, mt: 4 }}>
        <Typography variant="h6">Add New Fund</Typography>

        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Fund Name"
              fullWidth
              onChange={(e) => setNewFund({ ...newFund, name: e.target.value })}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="Category"
              fullWidth
              onChange={(e) =>
                setNewFund({ ...newFund, category: e.target.value })
              }
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Risk"
              fullWidth
              onChange={(e) => setNewFund({ ...newFund, risk: e.target.value })}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Returns (%)"
              fullWidth
              onChange={(e) =>
                setNewFund({ ...newFund, returns: e.target.value })
              }
            />
          </Grid>
        </Grid>

        <Button variant="contained" sx={{ mt: 3 }} onClick={addFund}>
          Add Fund
        </Button>
      </Card>

      <Typography variant="h6" sx={{ mt: 4 }}>
        Funds (Demo)
      </Typography>

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {funds.map((fund) => (
          <Grid item xs={12} sm={6} md={4} key={fund.id}>
            <Card sx={{ p: 2 }}>
              <CardContent>
                <Typography variant="h6">{fund.name}</Typography>
                <Typography>Category: {fund.category}</Typography>
                <Typography>Risk: {fund.risk}</Typography>
                <Typography>Returns: {fund.returns}%</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
