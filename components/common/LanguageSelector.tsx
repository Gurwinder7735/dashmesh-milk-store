"use client";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Box from "@mui/material/Box";
import { Globe } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/i18n/config";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectLanguage } from "@/store/selectors";
import { setLanguage } from "@/features/settings/settingsSlice";
import { useTranslation } from "@/i18n";
import type { Language } from "@/types";

interface LanguageSelectorProps {
  size?: "small" | "medium";
  fullWidth?: boolean;
}

export function LanguageSelector({
  size = "small",
  fullWidth = false,
}: LanguageSelectorProps) {
  const dispatch = useAppDispatch();
  const language = useAppSelector(selectLanguage);
  const { t } = useTranslation();

  const handleChange = (
    _event: React.MouseEvent<HTMLElement>,
    nextLanguage: Language | null,
  ) => {
    if (nextLanguage && nextLanguage !== language) {
      dispatch(setLanguage(nextLanguage));
    }
  };

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        width: fullWidth ? "100%" : "auto",
      }}
    >
      <ToggleButtonGroup
        value={language}
        exclusive
        onChange={handleChange}
        aria-label={t("language.label")}
        size={size}
        fullWidth={fullWidth}
        sx={{
          bgcolor: "#ECFDF5",
          borderRadius: "12px",
          p: 0.4,
          border: "1px solid #A7F3D0",
          "& .MuiToggleButtonGroup-grouped": {
            border: 0,
            borderRadius: "9px !important",
            px: size === "small" ? 1.5 : 2.5,
            py: size === "small" ? 0.6 : 1.1,
            minHeight: size === "small" ? 38 : 48,
            fontSize: size === "small" ? "0.9rem" : "1rem",
            fontWeight: 700,
            color: "#065F46",
            "&.Mui-selected": {
              bgcolor: "#0D6E4E",
              color: "#FFFFFF",
              boxShadow: "0 1px 4px rgba(6, 95, 70, 0.25)",
              "&:hover": {
                bgcolor: "#065F46",
              },
            },
          },
        }}
      >
        {SUPPORTED_LANGUAGES.map((item) => (
          <ToggleButton
            key={item.code}
            value={item.code}
            aria-label={item.label}
          >
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.6 }}>
              {item.code === language && <Globe size={15} />}
              <span>{item.label}</span>
            </Box>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
