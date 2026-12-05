"use client";

import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useTranslation } from "@/i18n";
import { formatQuantityFull } from "@/lib/quantity";

interface QuantityInputProps {
  kg: string;
  gm: string;
  onKgChange: (val: string) => void;
  onGmChange: (val: string) => void;
  kgError?: string;
  gmError?: string;
}

function sanitizeIntegerString(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function QuantityInput({
  kg,
  gm,
  onKgChange,
  onGmChange,
  kgError,
  gmError,
}: QuantityInputProps) {
  const { t, language } = useTranslation();

  const parsedKg = kg === "" ? 0 : Number(kg);
  const parsedGm = gm === "" ? 0 : Number(gm);

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
        {t("entries.quantityLabel")}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 1.5,
        }}
      >
        <TextField
          label={t("entries.kgLabel")}
          value={kg}
          onChange={(e) => onKgChange(sanitizeIntegerString(e.target.value))}
          placeholder="0"
          error={Boolean(kgError)}
          helperText={kgError}
          fullWidth
          slotProps={{
            htmlInput: {
              inputMode: "numeric",
              pattern: "[0-9]*",
              maxLength: 4,
              style: { fontSize: "1.3rem", fontWeight: 700 },
            },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
                    {t("milk.kgShort")}
                  </Typography>
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          label={t("entries.gmLabel")}
          value={gm}
          onChange={(e) => {
            const digits = sanitizeIntegerString(e.target.value);
            if (digits.length <= 3) {
              onGmChange(digits);
            }
          }}
          placeholder="0"
          error={Boolean(gmError)}
          helperText={gmError}
          fullWidth
          slotProps={{
            htmlInput: {
              inputMode: "numeric",
              pattern: "[0-9]*",
              maxLength: 3,
              style: { fontSize: "1.3rem", fontWeight: 700 },
            },
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
                    {t("milk.gmShort")}
                  </Typography>
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Box
        sx={{
          mt: 1.25,
          px: 2,
          py: 1.25,
          borderRadius: "12px",
          bgcolor: "#ECFDF5",
          border: "1px solid #A7F3D0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600, color: "#065F46" }}>
          {t("entries.quantityPreview")}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 800, color: "#064E3B" }}>
          {formatQuantityFull(
            Number.isFinite(parsedKg) ? parsedKg : 0,
            Number.isFinite(parsedGm) ? parsedGm : 0,
            language,
          )}
        </Typography>
      </Box>
    </Box>
  );
}
