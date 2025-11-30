import React from "react";
import { Container, Paper, Typography, Grid, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

// Icons for clarity
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import DataObjectIcon from '@mui/icons-material/DataObject';

const AdminFeatureCard = ({ title, description, icon, to }) => (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                {icon}
                <Typography variant="h6" fontWeight="bold" sx={{ ml: 1 }}>
                    {title}
                </Typography>
            </Box>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
                {description}
            </Typography>
        </Box>
        <Button 
            variant="contained" 
            component={Link} 
            to={to} 
            fullWidth 
            color="secondary"
            sx={{ mt: 2 }}
        >
            Go to Tool
        </Button>
    </Paper>
);

export default function Admin() {
  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom textAlign="center">
        🛠️ Admin & Financial Advisor Hub
      </Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
        Management tools for platform administration, fund data, and investor advice.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          <AdminFeatureCard
            title="Fund Data Management"
            description="Add, edit, or remove fund entries and update historical NAV/AUM data."
            icon={<DataObjectIcon color="primary" />}
            to="/admin/funds" 
          />
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          <AdminFeatureCard
            title="Educational Content Editor"
            description="Create and update articles, FAQs, and guides for investor perception and education."
            icon={<AutoFixHighIcon color="primary" />}
            to="/admin/content"
          />
        </Grid>
        
        <Grid item xs={12} md={6} lg={4}>
          <AdminFeatureCard
            title="Goal-Based Recommender"
            description="Input user risk/goals to generate tailored mutual fund recommendations."
            icon={<ManageSearchIcon color="primary" />}
            to="/admin/recommend"
          />
        </Grid>

        <Grid item xs={12} md={6} lg={4}>
          <AdminFeatureCard
            title="Market Trend Analysis"
            description="View high-level data visualizations and generate detailed performance reports."
            icon={<TrendingUpIcon color="primary" />}
            to="/admin/trends"
          />
        </Grid>

      </Grid>
    </Container>
  );
}