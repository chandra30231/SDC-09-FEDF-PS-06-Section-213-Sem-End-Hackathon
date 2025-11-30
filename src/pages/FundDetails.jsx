import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Typography, Button, Paper, Grid, Box } from "@mui/material";
import { getFundById, getFundAnalytics } from "../services/mockApi.js";
import FundChart from "../components/FundChart.jsx";
import AssetAllocationPieChart from "../components/PieChart.jsx";

export default function FundDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [fund, setFund] = useState(null);
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    getFundById(id).then(setFund);
    getFundAnalytics(id).then(setAnalytics);
  }, [id]);

  if (!fund) return <Container sx={{ mt: 5 }}>Loading...</Container>;

  const invest = () => {
    const list = JSON.parse(localStorage.getItem("investments") || "[]");
    if (!list.find((i) => i.id === fund.id)) list.push(fund);
    localStorage.setItem("investments", JSON.stringify(list));
    navigate("/investments");
  };

  return (
    <Container className="container" sx={{ mt: 5, mb: 8 }}>
      <Button onClick={() => navigate(-1)} className="btn btn-outline">
        ← Back to Funds
      </Button>

      <Typography variant="h4" sx={{ mt: 2 }} fontWeight="bold">
        {fund.name}
      </Typography>
      <Typography color="text.secondary">
        {fund.category} • Risk: {fund.risk} • Manager: {fund.manager}
      </Typography>

      <Grid container spacing={3} sx={{ mt: 3 }}>
        {/* Performance Chart */}
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              NAV Performance
            </Typography>
            <FundChart data={analytics} height={300} />
          </Paper>
        </Grid>

        {/* Asset Allocation Pie Chart */}
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Asset Allocation 
            </Typography>
            
            

[Image of Asset Allocation Pie Chart]
 

            <AssetAllocationPieChart data={fund.allocation} height={300} />
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h5" sx={{ mb: 1 }} fontWeight="bold">
          Fund Objective
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          {fund.description}
        </Typography>
        <Typography sx={{ mt: 2 }}>
          **AUM:** {fund.aum} | **1Y Returns:** {fund.returns}%
        </Typography>
      </Paper>

      <Button variant="contained" sx={{ mt: 3 }} onClick={invest}>
        Invest Now
      </Button>
    </Container>
  );
}