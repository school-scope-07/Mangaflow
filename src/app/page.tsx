"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  TextField,
  Typography
} from "@mui/material";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";

export default function HomePage() {
  const [storyIdea, setStoryIdea] = useState("");
  const router = useRouter();

  const handleGenerate = () => {
    const cleanIdea = storyIdea.trim();
    if (!cleanIdea) return;
    localStorage.setItem("storyIdea", cleanIdea);
    localStorage.removeItem("characters");
    localStorage.removeItem("panels");
    router.push("/character-setup");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 6,
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)"
      }}
    >
      <Card sx={{ maxWidth: 560, width: "100%", borderRadius: 4 }}>
        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <AutoStoriesIcon sx={{ fontSize: 32, color: "secondary.main" }} />
            <Typography variant="h5" color="primary">
              MangaFlow
            </Typography>
            <Chip label="Prototype" size="small" color="secondary" sx={{ ml: "auto" }} />
          </Box>

          <Typography variant="h4" fontWeight={800} gutterBottom>
            AI Manga Creator
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Turn your story idea into a mock manga storyboard — panels, characters, and dialogue — in seconds.
          </Typography>

          <TextField
            label="Your story idea"
            placeholder="Example: A shy girl discovers she has fire powers at school."
            value={storyIdea}
            onChange={(e) => setStoryIdea(e.target.value)}
            multiline
            rows={4}
            fullWidth
            sx={{ mb: 3 }}
          />

          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            disabled={!storyIdea.trim()}
            onClick={handleGenerate}
            sx={{ py: 1.5, fontSize: "1rem" }}
          >
            Generate Storyboard
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
