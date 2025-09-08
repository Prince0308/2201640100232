import React from "react";
import { useSelector } from "react-redux";
import { Typography, Card, CardContent } from "@mui/material";

function StatsPage() {
  const links = useSelector((state) => state.links);

  return (
    <div>
      <Typography variant="h5" gutterBottom>Statistics</Typography>
      {links.map((link, idx) => (
        <Card key={idx} sx={{ mb: 2 }}>
          <CardContent>
            <Typography>Shortened: http://localhost:3000/{link.shortcode}</Typography>
            <Typography>Created: {link.createdAt}</Typography>
            <Typography>Expires: {link.expiresAt}</Typography>
            <Typography>Total Clicks: {link.clicks.length}</Typography>
            {link.clicks.map((c, i) => (
              <Typography key={i} sx={{ ml: 2 }}>
                Click {i + 1}: {c.ts}, Source: {c.source}, Location: {c.location}
              </Typography>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default StatsPage;
