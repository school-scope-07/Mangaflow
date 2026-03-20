"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Skeleton,
  Stack,
  Typography
} from "@mui/material";
import EditNoteIcon from "@mui/icons-material/EditNote";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { Panel } from "@/lib/mockData";

type PanelImage = {
  panelId: string;
  src: string | null;
  loading: boolean;
  error: string | null;
};

export default function StoryboardPage() {
  const [panels, setPanels] = useState<Panel[]>([]);
  const [storyIdea, setStoryIdea] = useState("");
  const [style, setStyle] = useState("black and white manga");
  const [panelImages, setPanelImages] = useState<PanelImage[]>([]);
  const [generating, setGenerating] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const savedPanels = localStorage.getItem("panels");
    const savedIdea = localStorage.getItem("storyIdea") || "";
    const savedStyle = localStorage.getItem("mangaStyle") || "black and white manga";
    setStoryIdea(savedIdea);
    setStyle(savedStyle);

    if (!savedPanels) {
      router.push("/");
      return;
    }
    const parsed: Panel[] = JSON.parse(savedPanels);
    setPanels(parsed);
    setPanelImages(
      parsed.map((p) => ({ panelId: p.id, src: null, loading: false, error: null }))
    );
  }, [router]);

  const generateImages = async () => {
    const characters = JSON.parse(localStorage.getItem("characters") || "[]");
    setGenerating(true);

    setPanelImages((prev) => prev.map((img) => ({ ...img, loading: true, error: null })));

    await Promise.all(
      panels.map(async (panel) => {
        try {
          const res = await fetch("/api/generate-panel", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              sceneTitle: panel.title,
              sceneDescription: panel.description,
              characters,
              style
            })
          });
          const data = await res.json();

          setPanelImages((prev) =>
            prev.map((img) =>
              img.panelId === panel.id
                ? { ...img, loading: false, src: data.image ?? null, error: data.error ?? null }
                : img
            )
          );
        } catch (e) {
          setPanelImages((prev) =>
            prev.map((img) =>
              img.panelId === panel.id
                ? { ...img, loading: false, error: e instanceof Error ? e.message : "Failed to generate image" }
                : img
            )
          );
        }
      })
    );

    setGenerating(false);
  };

  const getImageState = (panelId: string) =>
    panelImages.find((img) => img.panelId === panelId);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", px: 2, py: 6 }}>
      <Box sx={{ maxWidth: 900, mx: "auto" }}>
        <Typography variant="overline" fontWeight={700} sx={{ color: "rgba(87, 88, 92, 1)" }}>
          Step 2 of 3
        </Typography>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Your Storyboard
        </Typography>

        <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" sx={{ mb: 4 }}>
          <Typography variant="body2" color="text.secondary">
            Story:{" "}
            <Box component="span" fontWeight={600} color="text.primary">
              {storyIdea}
            </Box>
          </Typography>
          <Chip label={style} size="small" color="secondary" sx={{ backgroundColor: '#57585c' }} />
        </Stack>

        <Button
          variant="contained"
          color="secondary"
          startIcon={generating ? <CircularProgress size={16} color="inherit" /> : <AutoAwesomeIcon />}
          onClick={generateImages}
          disabled={generating || panels.length === 0}
          sx={{ mb: 4 }}
        >
          {generating ? "Generating images..." : "Generate AI Images"}
        </Button>

        {generating && (
          <Alert severity="info" sx={{ mb: 3 }}>
            Generating manga panels with Gemini — this may take 15–30 seconds per panel.
          </Alert>
        )}

        <Grid container spacing={3}>
          {panels.map((panel) => {
            const imgState = getImageState(panel.id);
            return (
              <Grid item xs={12} sm={6} key={panel.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    border: "2px solid",
                    borderColor: "primary.main",
                    overflow: "hidden",
                    height: "100%"
                  }}
                >
                  {imgState?.loading ? (
                    <Skeleton variant="rectangular" height={220} animation="wave" />
                  ) : imgState?.src ? (
                    <Box
                      component="img"
                      src={imgState.src}
                      alt={panel.title}
                      sx={{ width: "100%", height: 220, objectFit: "cover", display: "block" }}
                    />
                  ) : (
                    <Box
                      sx={{
                        height: 220,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "grey.100",
                        gap: 1
                      }}
                    >
                      {imgState?.error ? (
                        <Typography variant="caption" color="error" textAlign="center" px={2}>
                          {imgState.error}
                        </Typography>
                      ) : (
                        <>
                          <AutoAwesomeIcon sx={{ color: "grey.400", fontSize: 32 }} />
                          <Typography variant="caption" color="text.secondary">
                            Click "Generate AI Images" above
                          </Typography>
                        </>
                      )}
                    </Box>
                  )}

                  <CardContent sx={{ p: 2.5 }}>
                    <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                      {panel.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {panel.description}
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Stack direction="row" spacing={1} alignItems="flex-start">
                      <FormatQuoteIcon fontSize="small" color="secondary" sx={{ mt: 0.3 }} />
                      <Typography variant="body2" fontStyle="italic" color="text.primary">
                        {panel.dialogue}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Stack direction="row" spacing={2} sx={{ mt: 5 }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => router.push("/character-setup")}
          >
            Back
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<EditNoteIcon />}
            onClick={() => router.push("/edit")}
            sx={{ ml: "auto" }}
          >
            Edit Panels
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
