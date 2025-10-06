"use client";

import { Box } from "@mui/material";
import Sidebar from "@/components/layout/Sidebar"; // muevelo a /components
import Header from "@/components/layout/Header"; // opcional si querés top bar
import { useEffect } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login");
      }
    }
  }, [user, loading, router]);

  if (loading) return <div>Loading...</div>;
  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      {/* Sidebar fijo */}
      <Box sx={{ flexShrink: 0, height: "100vh", position: "sticky", top: 0 }}>
        <Sidebar />
      </Box>

      {/* Contenedor principal */}
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {/* Header opcional */}
        <Box sx={{ position: "sticky", top: 0, zIndex: 1201 }}>
          <Header />
        </Box>

        {/* Contenido dinámico */}
        <Box component="main" sx={{ p: 3, overflow: "auto", flexGrow: 1 }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
