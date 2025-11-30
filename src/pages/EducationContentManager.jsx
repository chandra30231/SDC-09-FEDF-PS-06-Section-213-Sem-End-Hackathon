import React, { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
} from "@mui/material";
import toast from "react-hot-toast";

export default function EducationContentManager() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) {
      toast.error("Title and content are required.");
      return;
    }
    // Mock API call to save content
    console.log("Saving content:", { title, content });
    toast.success(`Content "${title}" published successfully!`);

    // Reset form
    setTitle("");
    setContent("");
  };

  return (
    <Container sx={{ mt: 6, mb: 8 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom textAlign="center">
        📚 Content Management
      </Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
        Create and update educational articles and FAQs for investors.
      </Typography>

      <Paper elevation={4} sx={{ p: 4, maxWidth: 800, margin: "auto" }}>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Article Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{ mb: 3 }}
            required
          />

          <TextField
            fullWidth
            label="Content (Rich-text editor placeholder)"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            multiline
            rows={10}
            sx={{ mb: 3 }}
            required
          />

          <Button type="submit" variant="contained" color="primary" fullWidth>
            Publish Article
          </Button>
        </form>
      </Paper>
    </Container>
  );
}