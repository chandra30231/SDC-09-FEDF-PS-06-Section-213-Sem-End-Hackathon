import React from "react";
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  LinearProgress,
  Button 
} from "@mui/material";
import FundChart from "../components/FundChart";
import { mockMarketData } from "../services/mockApi";

export default function MarketTrends() {
  const topFunds = mockMarketData.topFunds;
  const indexHistory = mockMarketData.indexHistory;

  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      <Button href="/admin" sx={{ mb: 2 }}>
        ← Back to Admin Hub
      </Button>

      <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
        📈 Market Trends & Insights
      </Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
        Analyze investment trends and key performance indicators.
      </Typography>

      <Grid container spacing={4}>
        {/* Index Performance Chart */}
        <Grid item xs={12}>
          <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Index Performance (Last 12 Months)
            </Typography>
            <FundChart data={indexHistory} height={350} />
          </Paper>
        </Grid>

        {/* Top Performing Funds */}
        <Grid item xs={12} md={6}>
          <Paper elevation={4} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Top Performing Funds (YTD)
            </Typography>
            <Box>
              {topFunds.map((fund, index) => (
                <Box key={fund.name} sx={{ mb: 2 }}>
                  <Typography variant="body1">
                    <strong>{index + 1}. {fund.name}</strong> ({fund.category})
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={fund.return}
                    sx={{ height: 10, borderRadius: 5, mt: 0.5 }}
                    color={fund.return > 15 ? "success" : "primary"}
                  />
                  <Typography
                    variant="caption"
                    sx={{ float: "right", fontWeight: "bold" }}
                  >
                    {fund.return}%
                  </Typography>
                  <Box sx={{ clear: 'both' }} />
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Report Generation Interface */}
        <Grid item xs={12} md={6}>
          <Paper elevation={4} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Report Generation Interface
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Generate downloadable CSV/PDF reports for historical data analysis.
            </Typography>
            <Button variant="contained" color="secondary" sx={{ mr: 2 }}>
              Generate CSV
            </Button>
            <Button variant="outlined" color="primary">
              Generate PDF
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}