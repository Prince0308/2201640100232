import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addLink } from "../features/links/linksSlice";
import {
  TextField,
  Button,
  Grid,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

function ShortenerPage() {
  const [urls, setUrls] = useState([{ originalUrl: "", validity: "", shortcode: "" }]);
  const [results, setResults] = useState([]);
  const dispatch = useDispatch();

  const handleChange = (index, field, value) => {
    const updated = [...urls];
    updated[index][field] = value;
    setUrls(updated);
  };

  const handleAddRow = () => {
    if (urls.length < 5) {
      setUrls([...urls, { originalUrl: "", validity: "", shortcode: "" }]);
    }
  };

  const handleSubmit = () => {
    try {
      const newResults = [];
      urls.forEach((u) => {
        if (!u.originalUrl) throw new Error("URL is required");
        const urlPattern = new RegExp("^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/.*)?$");
        if (!urlPattern.test(u.originalUrl)) throw new Error("Invalid URL format");
        const validity = u.validity ? parseInt(u.validity) : 30;
        dispatch(addLink({ originalUrl: u.originalUrl, validity, shortcode: u.shortcode }));
        newResults.push({
          originalUrl: u.originalUrl,
          shortcode: u.shortcode,
          validity,
        });
      });
      setResults(newResults);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <Typography variant="h5" gutterBottom>Shorten URLs</Typography>
      {urls.map((u, i) => (
        <Grid container spacing={2} key={i} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Original URL"
              fullWidth
              value={u.originalUrl}
              onChange={(e) => handleChange(i, "originalUrl", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              label="Validity (minutes)"
              fullWidth
              value={u.validity}
              onChange={(e) => handleChange(i, "validity", e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              label="Custom Shortcode"
              fullWidth
              value={u.shortcode}
              onChange={(e) => handleChange(i, "shortcode", e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      <Button variant="outlined" onClick={handleAddRow} sx={{ mr: 2 }}>Add URL</Button>
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
      <div style={{ marginTop: "20px" }}>
        {results.map((r, idx) => (
          <Card key={idx} sx={{ mb: 2 }}>
            <CardContent>
              <Typography>Original: {r.originalUrl}</Typography>
              <Typography>Shortened: http://localhost:3000/{r.shortcode}</Typography>
              <Typography>Expires in: {r.validity} minutes</Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default ShortenerPage;
