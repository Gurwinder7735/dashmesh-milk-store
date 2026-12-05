"use client";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { Lock, Settings } from "lucide-react";
import Link from "next/link";
import { REQUIRE_PIN } from "@/config/app";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/features/auth/authSlice";
import { useTranslation } from "@/i18n";
import { BrandLogo } from "@/components/common/BrandLogo";
import { LanguageSelector } from "@/components/common/LanguageSelector";

interface AppHeaderProps {
  title?: string;
}

export function AppHeader({ title }: AppHeaderProps) {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      className="no-print"
      sx={{
        bgcolor: "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #E2E8F0",
      }}
    >
      <Toolbar
        sx={{
          minHeight: { xs: 64, sm: 70 },
          px: { xs: 1.5, sm: 3 },
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Box
          component={Link}
          href="/dashboard"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            textDecoration: "none",
            color: "inherit",
            minWidth: 0,
          }}
        >
          <BrandLogo size="sm" />
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h6"
              noWrap
              sx={{
                fontWeight: 800,
                color: "#064E3B",
                fontSize: { xs: "1.05rem", sm: "1.2rem" },
                lineHeight: 1.2,
              }}
            >
              {title ?? t("app.name")}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, flexShrink: 0 }}>
          <LanguageSelector size="small" />
          <Tooltip title={t("nav.settings")}>
            <IconButton
              component={Link}
              href="/settings"
              aria-label={t("nav.settings")}
              sx={{
                color: "#334155",
                display: { xs: "inline-flex", md: "none" },
              }}
            >
              <Settings size={21} />
            </IconButton>
          </Tooltip>
          {REQUIRE_PIN && (
            <Tooltip title={t("app.lockApp")}>
              <IconButton
                onClick={() => dispatch(logout())}
                aria-label={t("app.lockApp")}
                sx={{ color: "#334155" }}
              >
                <Lock size={20} />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
