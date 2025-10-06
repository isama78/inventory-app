"use client";

import { AppBar, Toolbar, Typography, IconButton, Box, Button } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { DarkMode, LightMode, Logout } from "@mui/icons-material";
import { useAuth } from "@/app/context/AuthContext";
import Link from "next/link";
import { useState } from "react";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function Header() {
  const theme = useTheme();
  const { toggleDarkMode } = useThemeContext();
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await logout();
    setLoading(false);
  };

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight="bold" component={Link} href="/" sx={{ textDecoration: "none", color: "inherit" }}>
          Inventory App
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton onClick={toggleDarkMode} color="inherit">
            {theme.palette.mode === "dark" ? <LightMode /> : <DarkMode />}
          </IconButton>

          {user ? (
            <IconButton onClick={handleLogout} color="inherit" disabled={loading}>
              <Logout />
            </IconButton>
          ) : (
            <>
              <Button component={Link} href="/login" color="inherit">Login</Button>
              <Button component={Link} href="/register" color="inherit">Register</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
