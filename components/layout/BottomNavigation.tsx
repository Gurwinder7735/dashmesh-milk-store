"use client";

import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  FileSpreadsheet,
  Home,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";
import { useTranslation } from "@/i18n";

interface NavItem {
  href: string;
  labelKey: "nav.home" | "nav.suppliers" | "nav.entries" | "nav.addEntry";
  icon: typeof Home;
  isPrimary?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", labelKey: "nav.home", icon: Home },
  { href: "/suppliers", labelKey: "nav.suppliers", icon: Users },
  { href: "/entries", labelKey: "nav.entries", icon: ClipboardList },
  { href: "/entries/new", labelKey: "nav.addEntry", icon: PlusCircle, isPrimary: true },
];

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") {
    return pathname === "/" || pathname === "/dashboard";
  }
  if (href === "/entries/new") {
    return pathname === "/entries/new";
  }
  if (href === "/entries") {
    return pathname === "/entries" || (pathname.startsWith("/entries/") && pathname !== "/entries/new");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BottomNavigation() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <Paper
      component="nav"
      aria-label="Mobile navigation"
      elevation={0}
      className="no-print"
      sx={{
        display: { xs: "block", md: "none" },
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        borderTop: "1px solid #E2E8F0",
        bgcolor: "#FFFFFF",
        boxShadow: "0 -4px 20px rgba(15, 23, 42, 0.07)",
        pb: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          alignItems: "center",
          minHeight: 72,
          px: 0.75,
        }}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isRouteActive(pathname, item.href);

          if (item.isPrimary) {
            return (
              <ButtonBase
                key={item.href}
                component={Link}
                href={item.href}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 0.35,
                  py: 0.75,
                  px: 0.5,
                  mx: 0.5,
                  my: 0.75,
                  borderRadius: "14px",
                  minHeight: 56,
                  bgcolor: active ? "#064E3B" : "#0D6E4E",
                  color: "#FFFFFF",
                  boxShadow: "0 4px 12px rgba(13, 110, 78, 0.3)",
                  transition: "background-color 150ms ease",
                }}
              >
                <Icon size={24} strokeWidth={2.3} />
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.78rem",
                    lineHeight: 1.15,
                    color: "#FFFFFF",
                  }}
                >
                  {t(item.labelKey)}
                </Typography>
              </ButtonBase>
            );
          }

          return (
            <ButtonBase
              key={item.href}
              component={Link}
              href={item.href}
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.4,
                py: 1,
                px: 0.5,
                borderRadius: "12px",
                minHeight: 56,
                color: active ? "#0D6E4E" : "#64748B",
                bgcolor: active ? "#ECFDF5" : "transparent",
                mx: 0.25,
                transition: "all 150ms ease",
              }}
            >
              <Icon size={24} strokeWidth={active ? 2.4 : 2} />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: active ? 700 : 600,
                  fontSize: "0.8rem",
                  lineHeight: 1.15,
                  color: active ? "#0D6E4E" : "#475569",
                }}
              >
                {t(item.labelKey)}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>
    </Paper>
  );
}

export function DesktopSidebar() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const allItems = [
    ...NAV_ITEMS,
    { href: "/reports", labelKey: "dashboard.savedBills" as const, icon: FileSpreadsheet, isPrimary: false },
    { href: "/settings", labelKey: "nav.settings" as const, icon: Settings, isPrimary: false },
  ];

  return (
    <Box
      component="aside"
      aria-label="Desktop navigation"
      className="no-print"
      sx={{
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        width: 250,
        flexShrink: 0,
        borderRight: "1px solid #E2E8F0",
        bgcolor: "#FFFFFF",
        p: 2,
        gap: 1,
        position: "sticky",
        top: 70,
        height: "calc(100dvh - 70px)",
      }}
    >
      {allItems.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === "/settings" || item.href === "/reports"
            ? pathname === item.href
            : isRouteActive(pathname, item.href);

        if (item.isPrimary) {
          return (
            <ButtonBase
              key={item.href}
              component={Link}
              href={item.href}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                gap: 1.5,
                px: 2,
                py: 1.5,
                minHeight: 52,
                borderRadius: "14px",
                bgcolor: active ? "#064E3B" : "#0D6E4E",
                color: "#FFFFFF",
                fontWeight: 700,
                fontSize: "1rem",
                my: 0.5,
                boxShadow: "0 4px 12px rgba(13, 110, 78, 0.24)",
              }}
            >
              <Icon size={22} />
              <span>{t(item.labelKey)}</span>
            </ButtonBase>
          );
        }

        return (
          <ButtonBase
            key={item.href}
            component={Link}
            href={item.href}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: 1.5,
              px: 2,
              py: 1.35,
              minHeight: 50,
              borderRadius: "12px",
              bgcolor: active ? "#ECFDF5" : "transparent",
              color: active ? "#0D6E4E" : "#334155",
              fontWeight: active ? 700 : 600,
              fontSize: "1rem",
              "&:hover": {
                bgcolor: active ? "#ECFDF5" : "#F8FAFC",
              },
            }}
          >
            <Icon size={22} strokeWidth={active ? 2.4 : 2} />
            <span>{t(item.labelKey)}</span>
          </ButtonBase>
        );
      })}
    </Box>
  );
}
