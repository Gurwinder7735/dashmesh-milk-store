"use client";

import { useCallback, useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { APP_PIN, PIN_LENGTH } from "@/config/app";
import { useAppDispatch } from "@/store/hooks";
import { setAuthenticated } from "@/features/auth/authSlice";
import { useTranslation } from "@/i18n";
import { BrandLogo } from "@/components/common/BrandLogo";
import { LanguageSelector } from "@/components/common/LanguageSelector";
import { PinInput } from "@/components/common/PinInput";
import { NumericKeypad } from "@/components/common/NumericKeypad";

export function PinLockScreen() {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const [pin, setPin] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const verifyPin = useCallback(
    (candidate: string) => {
      if (candidate === APP_PIN) {
        setStatus("success");
        window.setTimeout(() => {
          dispatch(setAuthenticated(true));
        }, 420);
      } else {
        setStatus("error");
        window.setTimeout(() => {
          setPin("");
        }, 450);
      }
    },
    [dispatch],
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (status === "success") return;
      setStatus("idle");
      setPin((prev) => {
        if (prev.length >= PIN_LENGTH) return prev;
        const next = prev + digit;
        if (next.length === PIN_LENGTH) {
          verifyPin(next);
        }
        return next;
      });
    },
    [status, verifyPin],
  );

  const handleBackspace = useCallback(() => {
    if (status === "success") return;
    setStatus("idle");
    setPin((prev) => prev.slice(0, -1));
  }, [status]);

  const handleClear = useCallback(() => {
    if (status === "success") return;
    setStatus("idle");
    setPin("");
  }, [status]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key >= "0" && event.key <= "9") {
        event.preventDefault();
        handleDigit(event.key);
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleBackspace();
      } else if (event.key === "Escape") {
        event.preventDefault();
        handleClear();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleBackspace, handleClear, handleDigit]);

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#F6F8F7",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        py: { xs: 2.5, sm: 4 },
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 420, display: "flex", justifyContent: "flex-end" }}>
        <LanguageSelector size="small" />
      </Box>

      <Card
        sx={{
          width: "100%",
          maxWidth: 420,
          p: { xs: 3, sm: 4 },
          textAlign: "center",
          my: 2,
          boxShadow: "0 10px 30px rgba(13, 110, 78, 0.08)",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1.5 }}>
          <BrandLogo size="lg" />
          <Typography variant="h4" color="primary.dark" sx={{ mt: 0.5 }}>
            {t("app.name")}
          </Typography>
          <Typography variant="h6" color="text.primary" sx={{ fontWeight: 600 }}>
            {t("pin.welcome")}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 300 }}>
            {t("pin.subtitle")}
          </Typography>
        </Box>

        <PinInput
          length={PIN_LENGTH}
          valueLength={pin.length}
          status={status}
          ariaLabel={t("pin.enterPin")}
        />

        <Box sx={{ minHeight: 52, mb: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {status === "error" && (
            <Alert severity="error" sx={{ width: "100%", borderRadius: "12px", fontWeight: 600 }}>
              {t("pin.incorrect")}
            </Alert>
          )}
          {status === "success" && (
            <Alert severity="success" sx={{ width: "100%", borderRadius: "12px", fontWeight: 600 }}>
              {t("pin.success")}
            </Alert>
          )}
        </Box>

        <NumericKeypad
          onDigit={handleDigit}
          onBackspace={handleBackspace}
          onClear={handleClear}
          disabled={status === "success"}
          backspaceLabel={t("pin.backspace")}
          clearLabel={t("pin.clearPin")}
        />
      </Card>

      <Box sx={{ height: 16 }} />
    </Box>
  );
}
