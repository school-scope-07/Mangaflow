"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Character, generateMockPanels } from "@/lib/mockData";

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

const AVATAR_COLORS = ["#1a1a2e", "#e63946"];

export default function CharacterSetupPage() {
  const [characters, setCharacters] = useState<Character[]>([
    { id: makeId(), name: "", description: "" }
  ]);
  const router = useRouter();

  const canAddMore = useMemo(() => characters.length < 2, [characters.length]);

  const updateCharacter = (id: string, field: "name" | "description", value: string) => {
    setCharacters((prev) =>
      prev.map((char) => (char.id === id ? { ...char, [field]: value } : char))
    );
  };

  const addCharacter = () => {
    if (!canAddMore) return;
    setCharacters((prev) => [...prev, { id: makeId(), name: "", description: "" }]);
  };

  const handleContinue = () => {
    const storyIdea = localStorage.getItem("storyIdea") || "";
    const cleaned = characters.filter((c) => c.name.trim() && c.description.trim());
    if (!cleaned.length) return;
    const panels = generateMockPanels(storyIdea, cleaned);
    localStorage.setItem("characters", JSON.stringify(cleaned));
    localStorage.setItem("panels", JSON.stringify(panels));
    router.push("/storyboard");
  };

  const isValid = characters.some((c) => c.name.trim() && c.description.trim());

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", px: 2, py: 6 }}>
      <Box sx={{ maxWidth: 680, mx: "auto" }}>
        <Typography variant="overline" color="secondary" fontWeight={700}>
          Step 1 of 3
        </Typography>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          Character Setup
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          Add up to 2 characters for your manga. Give each one a name and a short description.
        </Typography>

        <Stack spacing={3}>
          {characters.map((char, index) => (
            <Card key={char.id} variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2.5 }}>
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: AVATAR_COLORS[index] ?? "#888",
                      fontWeight: 700
                    }}
                  >
                    {char.name ? char.name[0].toUpperCase() : `C${index + 1}`}
                  </Avatar>
                  <Typography variant="h6">Character {index + 1}</Typography>
                </Stack>

                <Divider sx={{ mb: 2.5 }} />

                <Stack spacing={2}>
                  <TextField
                    label="Name"
                    placeholder="e.g. Mina"
                    value={char.name}
                    onChange={(e) => updateCharacter(char.id, "name", e.target.value)}
                    fullWidth
                    size="small"
                  />
                  <TextField
                    label="Description"
                    placeholder="e.g. shy high school girl with short hair and fire powers"
                    value={char.description}
                    onChange={(e) => updateCharacter(char.id, "description", e.target.value)}
                    multiline
                    rows={3}
                    fullWidth
                    size="small"
                  />
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>

        <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
          <Button
            variant="outlined"
            startIcon={<PersonAddAlt1Icon />}
            onClick={addCharacter}
            disabled={!canAddMore}
          >
            Add Character
          </Button>
          <Button
            variant="contained"
            color="primary"
            endIcon={<ArrowForwardIcon />}
            onClick={handleContinue}
            disabled={!isValid}
            sx={{ ml: "auto" }}
          >
            Continue to Storyboard
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
