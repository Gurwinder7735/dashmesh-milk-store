"use client";

import { useEffect, useMemo } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  CheckCircle2,
  Download,
  Globe,
  IndianRupee,
  Info,
  Lock,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { REQUIRE_PIN } from "@/config/app";
import { selectMilkRates } from "@/store/selectors";
import { logout } from "@/features/auth/authSlice";
import { setMilkRates } from "@/features/settings/settingsSlice";
import { useTranslation } from "@/i18n";
import { formatCurrency } from "@/lib/billing";
import { createMilkRatesSchema, type MilkRatesFormValues } from "@/lib/validation";
import { LanguageSelector } from "@/components/common/LanguageSelector";
import { useToast } from "@/components/common/ToastProvider";
import { usePwa } from "@/components/pwa/PwaProvider";

export function SettingsView() {
  const dispatch = useAppDispatch();
  const rates = useAppSelector(selectMilkRates);
  const { t, language } = useTranslation();
  const { showToast } = useToast();
  const { canInstall, isInstalled, isIos, triggerInstall } = usePwa();

  const schema = useMemo(() => createMilkRatesSchema(language), [language]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MilkRatesFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      cowFatRate: String(rates.cowFatRate),
      buffaloFatRate: String(rates.buffaloFatRate),
    },
  });

  useEffect(() => {
    reset({
      cowFatRate: String(rates.cowFatRate),
      buffaloFatRate: String(rates.buffaloFatRate),
    });
  }, [rates.buffaloFatRate, rates.cowFatRate, reset]);

  const [cowVal = "0", buffaloVal = "0"] = useWatch({
    control,
    name: ["cowFatRate", "buffaloFatRate"],
  });

  const handleSaveRates = (values: MilkRatesFormValues) => {
    dispatch(
      setMilkRates({
        cowFatRate: Number(values.cowFatRate),
        buffaloFatRate: Number(values.buffaloFatRate),
      }),
    );
    showToast(t("settings.ratesSavedSuccess"), "success");
  };

  const cowExampleAmount = formatCurrency(
    (Number.isFinite(Number(cowVal)) ? Number(cowVal) : 0) * 4.2,
  );
  const buffaloExampleAmount = formatCurrency(
    (Number.isFinite(Number(buffaloVal)) ? Number(buffaloVal) : 0) * 6.5,
  );

  return (
    <Stack spacing={2.5}>
      <Typography variant="h5" sx={{ fontWeight: 800 }}>
        {t("settings.title")}
      </Typography>

      {/* Milk Fat Rates */}
      <Card sx={{ p: { xs: 2.25, sm: 3 } }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              bgcolor: "#ECFDF5",
              color: "#0D6E4E",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IndianRupee size={22} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t("settings.ratesTitle")}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t("settings.ratesDesc")}
            </Typography>
          </Box>
        </Box>

        <form onSubmit={handleSubmit(handleSaveRates)} noValidate>
          <Stack spacing={2.5}>
            <Controller
              name="cowFatRate"
              control={control}
              render={({ field }) => (
                <TextField
                  label={t("settings.cowFatRateLabel")}
                  value={field.value}
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (/^\d{0,4}(\.\d{0,2})?$/.test(raw)) {
                      field.onChange(raw);
                    }
                  }}
                  fullWidth
                  error={Boolean(errors.cowFatRate)}
                  helperText={
                    errors.cowFatRate?.message ||
                    t("settings.rateExample", {
                      fat: "4.2",
                      amount: cowExampleAmount,
                    })
                  }
                  slotProps={{
                    htmlInput: {
                      inputMode: "decimal",
                      style: { fontSize: "1.2rem", fontWeight: 700 },
                    },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 700 }}>
                            ₹
                          </Typography>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              )}
            />

            <Controller
              name="buffaloFatRate"
              control={control}
              render={({ field }) => (
                <TextField
                  label={t("settings.buffaloFatRateLabel")}
                  value={field.value}
                  onChange={(e) => {
                    const raw = e.target.value;
                    if (/^\d{0,4}(\.\d{0,2})?$/.test(raw)) {
                      field.onChange(raw);
                    }
                  }}
                  fullWidth
                  error={Boolean(errors.buffaloFatRate)}
                  helperText={
                    errors.buffaloFatRate?.message ||
                    t("settings.rateExample", {
                      fat: "6.5",
                      amount: buffaloExampleAmount,
                    })
                  }
                  slotProps={{
                    htmlInput: {
                      inputMode: "decimal",
                      style: { fontSize: "1.2rem", fontWeight: 700 },
                    },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 700 }}>
                            ₹
                          </Typography>
                        </InputAdornment>
                      ),
                    },
                  }}
                />
              )}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={isSubmitting}
            >
              {t("settings.saveRates")}
            </Button>
          </Stack>
        </form>
      </Card>

      {/* Language */}
      <Card sx={{ p: { xs: 2.25, sm: 3 } }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              bgcolor: "#ECFDF5",
              color: "#0D6E4E",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Globe size={22} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t("settings.languageTitle")}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t("settings.languageDesc")}
            </Typography>
          </Box>
        </Box>
        <LanguageSelector size="medium" fullWidth />
      </Card>

      {/* Install PWA App */}
      <Card sx={{ p: { xs: 2.25, sm: 3 } }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              bgcolor: "#ECFDF5",
              color: "#0D6E4E",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Smartphone size={22} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t("pwa.installTitle")}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t("pwa.installDesc")}
            </Typography>
          </Box>
        </Box>

        {isInstalled ? (
          <Chip
            icon={<CheckCircle2 size={17} />}
            label={t("pwa.installedBadge")}
            sx={{
              bgcolor: "#ECFDF5",
              color: "#065F46",
              fontWeight: 700,
              px: 1,
              minHeight: 40,
            }}
          />
        ) : canInstall ? (
          <Button
            variant="contained"
            size="large"
            fullWidth
            startIcon={<Download size={19} />}
            onClick={() => void triggerInstall()}
          >
            {t("pwa.installButton")}
          </Button>
        ) : (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              p: 1.5,
              borderRadius: "12px",
              bgcolor: "#F8FAFC",
              border: "1px solid #E2E8F0",
            }}
          >
            {isIos ? t("pwa.iosHint") : t("pwa.browserHint")}
          </Typography>
        )}
      </Card>

      {/* Security / Lock */}
      {REQUIRE_PIN && (
        <Card sx={{ p: { xs: 2.25, sm: 3 } }}>
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, mb: 2 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: "12px",
                bgcolor: "#FEF3C7",
                color: "#D97706",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={22} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {t("settings.securityTitle")}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t("settings.securityDesc")}
              </Typography>
            </Box>
          </Box>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            fullWidth
            startIcon={<Lock size={19} />}
            onClick={() => dispatch(logout())}
          >
            {t("settings.lockNow")}
          </Button>
        </Card>
      )}

      {/* About */}
      <Card sx={{ p: { xs: 2.25, sm: 3 } }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "12px",
              bgcolor: "#F1F5F9",
              color: "#475569",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Info size={22} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t("settings.aboutTitle")}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {t("settings.aboutDesc")}
            </Typography>
          </Box>
        </Box>
      </Card>
    </Stack>
  );
}
