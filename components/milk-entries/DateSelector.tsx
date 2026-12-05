"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Calendar } from "lucide-react";
import { useTranslation } from "@/i18n";
import {
  formatDisplayDate,
  getTodayDateString,
  getYesterdayDateString,
} from "@/lib/date";

interface DateSelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
}

export function DateSelector({
  value,
  onChange,
  error,
  label,
}: DateSelectorProps) {
  const { t, language } = useTranslation();
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          {label ?? t("entries.dateLabel")}
        </Typography>

        <Stack direction="row" spacing={1}>
          <Chip
            label={t("app.today")}
            clickable
            onClick={() => onChange(today)}
            color={value === today ? "primary" : "default"}
            variant={value === today ? "filled" : "outlined"}
          />
          <Chip
            label={t("app.yesterday")}
            clickable
            onClick={() => onChange(yesterday)}
            color={value === yesterday ? "primary" : "default"}
            variant={value === yesterday ? "filled" : "outlined"}
          />
        </Stack>
      </Box>

      <TextField
        type="date"
        fullWidth
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={Boolean(error)}
        helperText={
          error ||
          (value ? (
            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.6,
                color: "#0D6E4E",
                fontWeight: 600,
              }}
            >
              <Calendar size={14} />
              <span>{formatDisplayDate(value, language)}</span>
            </Box>
          ) : undefined)
        }
        slotProps={{
          htmlInput: {
            "aria-label": label ?? t("entries.dateLabel"),
          },
        }}
      />
    </Box>
  );
}
