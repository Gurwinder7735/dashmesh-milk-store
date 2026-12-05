"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { Droplets } from "lucide-react";
import type { MilkType } from "@/types";
import { useTranslation } from "@/i18n";

interface MilkTypeSelectorProps {
  value: MilkType;
  onChange: (value: MilkType) => void;
}

export function MilkTypeSelector({ value, onChange }: MilkTypeSelectorProps) {
  const { t } = useTranslation();

  const options: {
    value: MilkType;
    label: string;
    activeBg: string;
    activeBorder: string;
    activeText: string;
    badgeBg: string;
  }[] = [
    {
      value: "COW",
      label: t("milk.cow"),
      activeBg: "#E0F2FE",
      activeBorder: "#0284C7",
      activeText: "#0C4A6E",
      badgeBg: "#BAE6FD",
    },
    {
      value: "BUFFALO",
      label: t("milk.buffalo"),
      activeBg: "#ECFDF5",
      activeBorder: "#0D6E4E",
      activeText: "#064E3B",
      badgeBg: "#A7F3D0",
    },
  ];

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
        {t("entries.milkTypeLabel")}
      </Typography>
      <Box
        role="radiogroup"
        aria-label={t("entries.milkTypeLabel")}
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 1.5,
        }}
      >
        {options.map((opt) => {
          const selected = value === opt.value;

          return (
            <ButtonBase
              key={opt.value}
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.value)}
              sx={{
                minHeight: 72,
                borderRadius: "16px",
                border: "2px solid",
                borderColor: selected ? opt.activeBorder : "#E2E8F0",
                bgcolor: selected ? opt.activeBg : "#FFFFFF",
                color: selected ? opt.activeText : "#334155",
                px: 1.5,
                py: 1.5,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.75,
                transition: "all 150ms ease",
                boxShadow: selected
                  ? "0 4px 12px rgba(15, 23, 42, 0.08)"
                  : "none",
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: "10px",
                  bgcolor: selected ? opt.badgeBg : "#F1F5F9",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Droplets size={19} />
              </Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  fontSize: "1rem",
                  textAlign: "center",
                  lineHeight: 1.25,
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
