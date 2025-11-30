import React, { useState } from "react";
import { Container, Typography, TextField, Paper, Button } from "@mui/material";

export default function SipCalculator() {
  const [sip, setSIP] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const P = Number(sip);
    const r = Number(rate) / 100 / 12;
    const n = Number(years) * 12;
    if (!P || !r || !n) return alert("Enter valid fields");

    const maturity = P * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    setResult(Math.round(maturity));
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">SIP Calculator</Typography>

      <Paper sx={{ p: 3, maxWidth: 420, mt: 3 }}>
        <TextField
          fullWidth
          label="Monthly SIP (₹)"
          sx={{ mt: 2 }}
          value={sip}
          onChange={(e) => setSIP(e.target.value)}
        />

        <TextField
          fullWidth
          label="Expected Returns (%)"
          sx={{ mt: 2 }}
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <TextField
          fullWidth
          label="Investment Duration (Years)"
          sx={{ mt: 2 }}
          value={years}
          onChange={(e) => setYears(e.target.value)}
        />

        <Button variant="contained" fullWidth sx={{ mt: 3 }} onClick={calculate}>
          Calculate
        </Button>

        {result && (
          <Typography sx={{ mt: 2 }} fontWeight={700}>
            Maturity Value: ₹{result.toLocaleString()}
          </Typography>
        )}
      </Paper>
    </Container>
  );
}