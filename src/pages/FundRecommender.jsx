import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import { getMockRecommendations } from "../services/mockApi";

export default function FundRecommender() {
  const [risk, setRisk] = useState("moderate");
  const [goal, setGoal] = useState("retirement");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setRecommendations([]);
    const recs = await getMockRecommendations(risk, goal);
    setRecommendations(recs);
    setLoading(false);
  };

  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
        🎯 Fund Recommendation Tool
      </Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
        Input client profile details to suggest suitable mutual funds.
      </Typography>

      <Paper elevation={4} sx={{ p: 4, maxWidth: 600, margin: "auto" }}>
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Client Risk Profile</InputLabel>
          <Select
            value={risk}
            label="Client Risk Profile"
            onChange={(e) => setRisk(e.target.value)}
          >
            <MenuItem value="low">Low (Capital Preservation)</MenuItem>
            <MenuItem value="moderate">Moderate (Balanced Growth)</MenuItem>
            <MenuItem value="high">High (Aggressive Growth)</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Financial Goal</InputLabel>
          <Select
            value={goal}
            label="Financial Goal"
            onChange={(e) => setGoal(e.target.value)}
          >
            <MenuItem value="retirement">Retirement Planning (Long-term)</MenuItem>
            <MenuItem value="education">Child's Education (Mid-term)</MenuItem>
            <MenuItem value="short">Short-term Goal (Debt)</MenuItem>
          </Select>
        </FormControl>

        <Button
          variant="contained"
          fullWidth
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Recommendations"}
        </Button>

        {recommendations.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Suggested Funds:
            </Typography>
            <List>
              {recommendations.map((fund) => (
                <ListItem key={fund.id} sx={{ bgcolor: "background.default", mb: 1, borderRadius: 1 }}>
                  <ListItemIcon>
                    <FlashOnIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={fund.name}
                    secondary={`Category: ${fund.category} | Expected Return: ${fund.returns}%`}
                  />
                </ListItem>
              ))}
            </List>
          </Box>
        )}
      </Paper>
    </Container>
  );
}