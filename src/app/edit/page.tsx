"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  IconButton,
  Stack,
  TextField,
  Tooltip,
  Typography
} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Panel } from "@/lib/mockData";

export default function EditPage() {
  const [panels, setPanels] = useState<Panel[]>([]);
  const router = useRouter();

  useEffect(() => {
    const savedPanels = localStorage.getItem("panels");
    if (!savedPanels) {
      router.push("/");
      return;
    }
    setPanels(JSON.parse(savedPanels));
  }, [router]);

  const updateDialogue = (id: string, dialogue: string) => {
    setPanels((prev) => prev.map((panel) => (panel.id === id ? { ...panel, dialogue } : panel)));
  };

  const movePanel = (index: number, direction: "up" | "down") => {
    const nextIndex = direction === "up" ? index - 1 : index + 1;
    if (nextIndex < 0 || nextIndex >= panels.length) return;
    const nextPanels = [...panels];
    [nextPanels[index], nextPanels[nextIndex]] = [nextPanels[nextIndex], nextPanels[index]];
    setPanels(nextPanels);
  };

  const saveChanges = () => {
    localStorage.setItem("panels", JSON.stringify(panels));
    router.push("/storyboard");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", px: 2, py: 6 }}>
      <Box sx={{ maxWidth: 760, mx: "auto" }}>
        <Typography variant="overline" color="secondary" fontWeight={700}>
          Step 3 of 3
        </Typography>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Edit Storyboard
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Update dialogue text and reorder panels using the arrow buttons.
        </Typography>

        <Stack spacing={3}>
          {panels.map((panel, index) => (
            <Card key={panel.id} variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {panel.title}
                  </Typography>
                  <Stack direction="row" spacing={0.5}>
                    <Tooltip title="Move Up">
                      <span>
                        <IconButton
                          size="small"
                          onClick={() => movePanel(index, "up")}
                          disabled={index === 0}
                        >
                          <ArrowUpwardIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Move Down">
                      <span>
                        <IconButton
                          size="small"
                          onClick={() => movePanel(index, "down")}
                          disabled={index === panels.length - 1}
                        >
                          <ArrowDownwardIcon fontSize="small" />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </Stack>
                </Stack>

                <Divider sx={{ mb: 2 }} />

                <TextField
                  label="Dialogue"
                  value={panel.dialogue}
                  onChange={(e) => updateDialogue(panel.id, e.target.value)}
                  multiline
                  rows={3}
                  fullWidth
                  size="small"
                />
              </CardContent>
            </Card>
          ))}
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mt: 5 }}>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => router.push("/storyboard")}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<SaveIcon />}
            onClick={saveChanges}
            sx={{ ml: "auto" }}
          >
            Save Changes
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
