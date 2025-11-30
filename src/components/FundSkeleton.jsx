import React from "react";
import { Card, Skeleton } from "@mui/material";

export default function FundSkeleton() {
  return (
    <Card sx={{ p: 2, borderRadius: 3 }}>
      <Skeleton height={30} width="80%" />
      <Skeleton height={20} width="40%" sx={{ mt: 1 }} />
      <Skeleton height={150} sx={{ mt: 2 }} />
      <Skeleton height={40} width="60%" sx={{ mt: 2 }} />
    </Card>
  );
}