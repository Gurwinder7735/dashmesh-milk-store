"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: ReactNode;
  accentColor?: string;
  accentBg?: string;
  highlight?: boolean;
}

export function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  accentColor = "#0D6E4E",
  accentBg = "#ECFDF5",
  highlight = false,
}: SummaryCardProps) {
  return (
    <Card
      sx={{
        p: { xs: 2, sm: 2.5 },
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        bgcolor: highlight ? "#0D6E4E" : "#FFFFFF",
        color: highlight ? "#FFFFFF" : "text.primary",
        borderColor: highlight ? "#0D6E4E" : "#E2E8F0",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 1.5,
          mb: 1.5,
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: highlight ? "rgba(255,255,255,0.88)" : "text.secondary",
            fontSize: "0.95rem",
          }}
        >
          {title}
        </Typography>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: "12px",
            bgcolor: highlight ? "rgba(255,255,255,0.18)" : accentBg,
            color: highlight ? "#FFFFFF" : accentColor,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
      </Box>

      <Box>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            fontSize: { xs: "1.25rem", sm: "1.45rem" },
            color: highlight ? "#FFFFFF" : "text.primary",
            wordBreak: "break-word",
          }}
        >
          {value}
        </Typography>
        {subtitle && (
          <Typography
            variant="caption"
            sx={{
              display: "block",
              mt: 0.4,
              color: highlight ? "rgba(255,255,255,0.8)" : "text.secondary",
              fontSize: "0.85rem",
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </Card>
  );
}
