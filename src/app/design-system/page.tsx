"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Stack direction="row" alignItems="center" spacing={2} mb={3}>
      <Typography
        variant="overline"
        sx={{ color: "text.secondary", letterSpacing: 2, whiteSpace: "nowrap" }}
      >
        {children}
      </Typography>
      <Divider sx={{ flex: 1 }} />
    </Stack>
  );
}

function TokenRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <Stack direction="row" justifyContent="space-between" alignItems="center" py={0.75}>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography
        variant="body2"
        fontWeight={600}
        sx={{ fontFamily: mono ? "monospace" : undefined }}
      >
        {value}
      </Typography>
    </Stack>
  );
}

function ColorSwatch({ label, color, textColor }: { label: string; color: string; textColor?: string }) {
  return (
    <Box sx={{ borderRadius: 2, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", minWidth: 140 }}>
      <Box sx={{ bgcolor: color, height: 72 }} />
      <Box sx={{ bgcolor: "background.paper", px: 1.5, py: 1 }}>
        <Typography variant="caption" fontWeight={700} display="block">{label}</Typography>
        <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary" }}>{color}</Typography>
      </Box>
    </Box>
  );
}

export default function DesignSystemPage() {
  const theme = useTheme();
  const p = theme.palette;

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", px: 4, py: 6 }}>
      <Box sx={{ maxWidth: 900, mx: "auto" }}>

        {/* Header */}
        <Stack direction="row" alignItems="flex-end" spacing={2} mb={6} pb={3} sx={{ borderBottom: `2px solid ${p.primary.main}` }}>
          <Typography variant="h4" fontWeight={800}>
            MangaFlow Design System
          </Typography>
          <Chip label="theme.ts · MUI v5" size="small" sx={{ mb: 0.5, fontFamily: "monospace", fontSize: 11 }} />
        </Stack>

        {/* ── COLORS ── */}
        <Box mb={7}>
          <SectionLabel>Color Palette</SectionLabel>
          <Stack direction="row" flexWrap="wrap" gap={2}>
            <ColorSwatch label="primary.main" color={p.primary.main} />
            <ColorSwatch label="secondary.main" color={p.secondary.main} />
            <ColorSwatch label="background.default" color={p.background.default} />
            <ColorSwatch label="background.paper" color={p.background.paper} />
            <ColorSwatch label="text.primary" color={p.text.primary} />
            <ColorSwatch label="text.secondary" color={p.text.secondary} />
          </Stack>
        </Box>

        {/* ── TYPOGRAPHY ── */}
        <Box mb={7}>
          <SectionLabel>Typography</SectionLabel>
          <Card>
            <CardContent sx={{ p: 4 }}>
              {[
                { variant: "h1", label: "H1 · 40px · w700", text: "Manga Story" },
                { variant: "h2", label: "H2 · 32px · w700", text: "Character Setup" },
                { variant: "h4", label: "H4 · 24px · w800", text: "Your Storyboard" },
                { variant: "h5", label: "H5 · 20px · w700", text: "Panel Editor" },
                { variant: "h6", label: "H6 · 16px · w600", text: "Scene Description" },
                { variant: "body1", label: "Body 1 · 16px", text: "The hero stands at the edge of the city, wind in their cape." },
                { variant: "body2", label: "Body 2 · 14px", text: "Generate panels automatically from your story idea using AI." },
              ].map(({ variant, label, text }, i, arr) => (
                <Box key={variant}>
                  <Stack direction="row" alignItems="baseline" spacing={3} py={2}>
                    <Typography
                      variant="caption"
                      sx={{ fontFamily: "monospace", color: "text.secondary", minWidth: 140, flexShrink: 0 }}
                    >
                      {label}
                    </Typography>
                    <Typography variant={variant as any}>{text}</Typography>
                  </Stack>
                  {i < arr.length - 1 && <Divider />}
                </Box>
              ))}
              <Divider />
              <Stack direction="row" alignItems="baseline" spacing={3} py={2}>
                <Typography
                  variant="caption"
                  sx={{ fontFamily: "monospace", color: "text.secondary", minWidth: 140, flexShrink: 0 }}
                >
                  Overline · 11px · w700
                </Typography>
                <Typography variant="overline" sx={{ color: "rgba(87, 88, 92, 1)", fontWeight: 700 }}>
                  Step 2 of 3
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Box>

        {/* ── SHAPE ── */}
        <Box mb={7}>
          <SectionLabel>Shape &amp; Border Radius</SectionLabel>
          <Stack direction="row" flexWrap="wrap" gap={2}>
            {[
              { r: 0, label: "0px", sub: "Sharp" },
              { r: "8px", label: "8px", sub: "Button" },
              { r: `${theme.shape.borderRadius}px`, label: `${theme.shape.borderRadius}px`, sub: "Global" },
              { r: "16px", label: "16px", sub: "Card" },
              { r: "999px", label: "999px", sub: "Pill" },
            ].map(({ r, label, sub }) => (
              <Box
                key={label}
                sx={{
                  width: 120,
                  height: 80,
                  borderRadius: r,
                  bgcolor: "background.paper",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 0.25,
                }}
              >
                <Typography variant="caption" fontWeight={700}>{label}</Typography>
                <Typography variant="caption" color="text.secondary">{sub}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* ── COMPONENTS ── */}
        <Box mb={7}>
          <SectionLabel>Component Overrides</SectionLabel>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>

            {/* Buttons */}
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary", letterSpacing: 1.5, textTransform: "uppercase" }}>
                  MuiButton
                </Typography>
                <Stack spacing={1.5} mt={2}>
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    <Button variant="contained" color="primary">Primary</Button>
                    <Button variant="contained" color="secondary">Secondary</Button>
                  </Stack>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined">Outlined</Button>
                    <Button variant="text">Text</Button>
                  </Stack>
                  <Divider />
                  <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary", lineHeight: 2 }}>
                    textTransform: none<br />
                    fontWeight: 600<br />
                    borderRadius: 8px
                  </Typography>
                </Stack>
              </CardContent>
            </Card>

            {/* Card */}
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary", letterSpacing: 1.5, textTransform: "uppercase" }}>
                  MuiCard
                </Typography>
                <Box mt={2}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">Panel 01 — The Arrival</Typography>
                      <Typography variant="body2" color="text.secondary" mt={0.5}>
                        A lone figure descends from the sky, silhouetted against a crimson dusk.
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
                <Divider sx={{ my: 1.5 }} />
                <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary", lineHeight: 2 }}>
                  borderRadius: 16px<br />
                  boxShadow: 0 2px 12px rgba(0,0,0,0.08)
                </Typography>
              </CardContent>
            </Card>

            {/* TextField */}
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary", letterSpacing: 1.5, textTransform: "uppercase" }}>
                  MuiTextField
                </Typography>
                <Stack spacing={1.5} mt={2}>
                  <TextField label="Story idea" placeholder="Describe your story…" size="small" fullWidth />
                  <TextField label="Filled" defaultValue="Hero returns to hometown" size="small" fullWidth />
                </Stack>
                <Divider sx={{ my: 1.5 }} />
                <Typography variant="caption" sx={{ fontFamily: "monospace", color: "text.secondary", lineHeight: 2 }}>
                  variant: outlined (default)<br />
                  borderRadius: 12px (global)
                </Typography>
              </CardContent>
            </Card>

          </Stack>
        </Box>

        {/* ── TOKENS ── */}
        <Box mb={7}>
          <SectionLabel>Raw Tokens</SectionLabel>
          <Card>
            <CardContent sx={{ px: 4 }}>
              <TokenRow label="primary.main" value={p.primary.main} mono />
              <Divider />
              <TokenRow label="secondary.main" value={p.secondary.main} mono />
              <Divider />
              <TokenRow label="background.default" value={p.background.default} mono />
              <Divider />
              <TokenRow label="background.paper" value={p.background.paper} mono />
              <Divider />
              <TokenRow label="text.primary" value={p.text.primary} mono />
              <Divider />
              <TokenRow label="text.secondary" value={p.text.secondary} mono />
              <Divider />
              <TokenRow label="shape.borderRadius" value={`${theme.shape.borderRadius}px`} mono />
              <Divider />
              <TokenRow label="typography.fontFamily" value={theme.typography.fontFamily ?? ""} mono />
            </CardContent>
          </Card>
        </Box>

      </Box>
    </Box>
  );
}
