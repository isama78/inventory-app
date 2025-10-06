"use client";

import { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import {
  TextField,
  Button,
  Typography,
  Link as MuiLink,
  Alert,
} from "@mui/material";
import NextLink from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register } = useAuth();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await register(email, password);
      setSuccess(true);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Ocurrió un error inesperado");
    }

    setLoading(false);
  };
  console.log("success", success);
  return (
    <form
      onSubmit={handleRegister}
      style={{
        maxWidth: 400,
        margin: "0 auto",
        marginTop: "5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <Typography variant="h5" textAlign="center">
        Register
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}
      {success && (
        <Alert severity="success">
          Usuario registrado. Revisa tu correo para confirmar.
        </Alert>
      )}

      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
      />

      <Button variant="contained" type="submit" disabled={loading}>
        {loading ? "Cargando..." : "Registrar"}
      </Button>

      <Typography variant="body2" textAlign="center">
        Ya tienes cuenta?{" "}
        <MuiLink component={NextLink} href="/login">
          Loguearte
        </MuiLink>
      </Typography>
    </form>
  );
}
