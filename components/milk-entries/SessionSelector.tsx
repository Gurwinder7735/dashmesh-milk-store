"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { Moon, Sun } from "lucide-react";
import type { MilkSession } from "@/types";
import { useTranslation } from "@/i18n";

interface SessionSelectorProps {
  value: MilkSession;
  onChange: (value: MilkSession) => void;
}

export function SessionSelector({ value, onChange }: SessionSelectorProps) {
  const { t } = useTranslation();

  const options: {
    value: MilkSession;
    label: string;
    icon: typeof Sun;
    activeBg: string;
    activeBorder: string;
    activeText: string;
    iconBg: string;
  }[] = [
    {
      value: "MORNING",
      label: t("milk.morning"),
      icon: Sun,
      activeBg: "#FEF3C7",
      activeBorder: "#D97706",
      activeText: "#78350F",
      iconBg: "#FDE68A",
    },
    {
      value: "EVENING",
      label: t("milk.evening"),
      icon: Moon,
      activeBg: "#EDE9FE",
      activeBorder: "#6D28D9",
      activeText: "#4C1D95",
      iconBg: "#DDD6FE",
    },
  ];

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
        {t("entries.sessionLabel")}
      </Typography>
      <Box
        role="radiogroup"
        aria-label={t("entries.sessionLabel")}
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 1.5,
        }}
      >
        {options.map((opt) => {
          const Icon = opt.icon;
          const selected = value === opt.value;

          return (
            <ButtonBase
              key={opt.value}
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.value)}
              sx={{
                minHeight: 68,
                borderRadius: "16px",
                border: "2px solid",
                borderColor: selected ? opt.activeBorder : "#E2E8F0",
                bgcolor: selected ? opt.activeBg : "#FFFFFF",
                color: selected ? opt.activeText : "#334155",
                px: 2,
                py: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1.25,
                transition: "all 150ms ease",
                boxShadow: selected
                  ? "0 4px 12px rgba(15, 23, 42, 0.08)"
                  : "none",
              }}
            >
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "11px",
                  bgcolor: selected ? opt.iconBg : "#F1F5F9",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={21} />
              </Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  fontSize: "1.08rem",
                }}
              >
                {opt.label}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
}
