"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import type { ReactNode } from "react";
import { AppHeader } from "./AppHeader";
import { BottomNavigation, DesktopSidebar } from "./BottomNavigation";

interface AppShellProps {
  children: ReactNode;
  title?: string;
}

export function AppShell({ children, title }: AppShellProps) {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}
    >
      <AppHeader title={title} />

      <Box sx={{ display: "flex", flex: 1 }}>
        <DesktopSidebar />

        <Box
          component="main"
          className="print-main"
          sx={{
            flex: 1,
            minWidth: 0,
            pb: { xs: "calc(96px + env(safe-area-inset-bottom, 0px))", md: 5 },
            pt: { xs: 2, sm: 3 },
          }}
        >
          <Container maxWidth="md" className="print-container" sx={{ px: { xs: 2, sm: 3 } }}>
            {children}
          </Container>
        </Box>
      </Box>

      <BottomNavigation />
    </Box>
  );
}
