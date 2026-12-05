"use client";

import Box from "@mui/material/Box";
import { Milk } from "lucide-react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
}

const SIZE_MAP = {
  sm: { box: 38, icon: 20, radius: 10 },
  md: { box: 44, icon: 24, radius: 12 },
  lg: { box: 68, icon: 36, radius: 20 },
} as const;

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const dims = SIZE_MAP[size];

  return (
    <Box
      aria-hidden="true"
      sx={{
        width: dims.box,
        height: dims.box,
        borderRadius: `${dims.radius}px`,
        background: "linear-gradient(135deg, #0D6E4E 0%, #10B981 100%)",
        color: "#FFFFFF",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 14px rgba(13, 110, 78, 0.25)",
        flexShrink: 0,
      }}
    >
      <Milk size={dims.icon} strokeWidth={2.2} />
    </Box>
  );
}
