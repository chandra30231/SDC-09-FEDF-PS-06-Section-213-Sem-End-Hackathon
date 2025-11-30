import React from "react";
import { Container, Typography, Button, Box, Grid } from "@mui/material";
import { Link } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";
import { keyframes } from "@mui/system";

// Icons for the rotating animation
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PieChartIcon from '@mui/icons-material/PieChart';
import SecurityIcon from '@mui/icons-material/Security';
import SavingsIcon from '@mui/icons-material/Savings';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

// --- Animations ---
const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const rotateReverse = keyframes`
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
`;

export default function Home() {
  const { mode } = useThemeContext();

  return (
    <Box
      className="page-hero"
      sx={{
        background:
          mode === "dark"
            ? "linear-gradient(180deg, #071b3b 0%, #0a0f2d 100%)"
            : "#f4f6f9",
        minHeight: "90vh", // Increased height for better layout
        display: "flex",
        alignItems: "center",
        overflow: "hidden", // Prevent scrollbars from animation
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          
          {/* LEFT SIDE: Text Content */}
          <Grid item xs={12} md={6} sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography
              variant="h2"
              className="hero-title"
              sx={{
                color: mode === "dark" ? "#00e5ff" : "#1976d2",
                mb: 2,
                fontWeight: 800,
                fontSize: { xs: "2.5rem", md: "3.5rem" }
              }}
            >
              Smart Investing <br /> Starts Here.
            </Typography>
            <Typography
              variant="h6"
              className="hero-sub"
              sx={{ mb: 4, maxWidth: "600px", mx: { xs: "auto", md: 0 } }}
              color="text.secondary"
            >
              Explore mutual funds, compare risks and returns, and align your investments with your financial goals—all in one place.
            </Typography>

            <Box sx={{ display: "flex", gap: 3, justifyContent: { xs: "center", md: "flex-start" } }}>
              <Button
                component={Link}
                to="/funds"
                variant="contained"
                size="large"
                className={mode === "light" ? "glow-button-light" : "glow-button-dark"}
              >
                Explore Funds
              </Button>
              <Button
                component={Link}
                to="/compare"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: mode === "dark" ? "#1de9b6" : "#42a5f5",
                  color: mode === "dark" ? "#1de9b6" : "#1976d2",
                  borderWidth: 2,
                  "&:hover": { borderWidth: 2 }
                }}
              >
                Compare Funds
              </Button>
            </Box>

            {/* Feature Highlights (Small) */}
            <Grid container spacing={2} sx={{ mt: 6, textAlign: "left" }}>
               {[
                 { title: "Transparent Risk", desc: "Clear ratings." },
                 { title: "Powerful Comparison", desc: "Analyze metrics." },
                 { title: "Goal Planning", desc: "SIP Calculator." }
               ].map((item, index) => (
                 <Grid item xs={4} key={index}>
                    <Typography variant="subtitle1" fontWeight="bold" sx={{ fontSize: '1rem' }}>
                      {item.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.desc}
                    </Typography>
                 </Grid>
               ))}
            </Grid>
          </Grid>

          {/* RIGHT SIDE: 360 Degree Rotating Visual */}
          <Grid item xs={12} md={6} sx={{ display: "flex", justifyContent: "center", position: "relative" }}>
             
             {/* The Rotating Container */}
             <Box
               sx={{
                 position: "relative",
                 width: { xs: 300, md: 450 },
                 height: { xs: 300, md: 450 },
                 animation: `${rotate} 30s linear infinite`,
                 // Background circle design
                 "&::before": {
                    content: '""',
                    position: "absolute",
                    top: "10%",
                    left: "10%",
                    right: "10%",
                    bottom: "10%",
                    border: `2px dashed ${mode === 'dark' ? 'rgba(0, 229, 255, 0.3)' : 'rgba(25, 118, 210, 0.3)'}`,
                    borderRadius: "50%",
                 },
                 "&::after": {
                    content: '""',
                    position: "absolute",
                    top: "0",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    border: `1px solid ${mode === 'dark' ? 'rgba(0, 229, 255, 0.1)' : 'rgba(25, 118, 210, 0.1)'}`,
                    borderRadius: "50%",
                 }
               }}
             >
                {/* Center Static Icon (Does not rotate with container, or rotates counter to stay still) */}
                <Box sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    animation: `${rotateReverse} 30s linear infinite` // Counter rotate to keep it upright
                }}>
                   <Box sx={{
                       width: 100, height: 100,
                       bgcolor: mode === 'dark' ? 'rgba(0,0,0,0.5)' : '#fff',
                       borderRadius: '50%',
                       display: 'flex', alignItems: 'center', justifyContent: 'center',
                       boxShadow: '0 0 30px rgba(0,229,255,0.2)',
                       animation: `${float} 3s ease-in-out infinite`
                   }}>
                      <CurrencyRupeeIcon sx={{ fontSize: 50, color: mode === 'dark' ? '#00e5ff' : '#1976d2' }} />
                   </Box>
                </Box>

                {/* Orbiting Icons */}
                {/* We place them using absolute positioning and rotation transforms */}
                {[
                  { icon: <TrendingUpIcon />, color: "#4caf50", top: "5%", left: "50%" },
                  { icon: <PieChartIcon />, color: "#ff9800", top: "50%", left: "95%" },
                  { icon: <SecurityIcon />, color: "#f44336", top: "95%", left: "50%" },
                  { icon: <SavingsIcon />, color: "#9c27b0", top: "50%", left: "5%" },
                  { icon: <AccountBalanceIcon />, color: "#03a9f4", top: "18%", left: "18%" },
                ].map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        position: "absolute",
                        top: item.top,
                        left: item.left,
                        transform: "translate(-50%, -50%)",
                        // The icon wrapper rotates counter-clockwise so the icon itself stays upright!
                        animation: `${rotateReverse} 30s linear infinite`
                      }}
                    >
                      <Box sx={{
                          p: 2,
                          bgcolor: mode === 'dark' ? '#0a0f2d' : '#fff',
                          borderRadius: '50%',
                          boxShadow: 3,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                      }}>
                          {React.cloneElement(item.icon, { sx: { fontSize: 32, color: item.color } })}
                      </Box>
                    </Box>
                ))}

             </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}