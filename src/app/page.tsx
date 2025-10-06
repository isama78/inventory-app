"use client";

import Link from "next/link";
import { Box, Typography, Button, Paper, useTheme } from "@mui/material";
import Header from "@/components/layout/Header";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function HomePage() {
  const { darkMode } = useThemeContext();
  const theme = useTheme(); // <- este viene del ThemeProvider global

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header con toggle */}
      <Header />

      {/* Contenido principal */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: darkMode
            ? "linear-gradient(to bottom right, #1a1a1a, #333)"
            : "linear-gradient(to bottom right, #f5f5f5, #e0e0e0)",
          p: 2,
        }}
      >
        <Paper
          elevation={6}
          sx={{
            borderRadius: 4,
            p: 6,
            maxWidth: 500,
            textAlign: "center",
            backgroundColor: theme.palette.background.paper,
          }}
        >
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Inventory App
          </Typography>
          <Typography variant="body1" color="text.secondary" mb={4}>
            A modern inventory management app built with Next.js, Supabase and MUI.
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
            <Button
              component={Link}
              href="/login"
              variant="contained"
              size="large"
              sx={{ borderRadius: 2, px: 4 }}
            >
              Login
            </Button>
            <Button
              component={Link}
              href="/register"
              variant="outlined"
              size="large"
              sx={{ borderRadius: 2, px: 4 }}
            >
              Register
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
