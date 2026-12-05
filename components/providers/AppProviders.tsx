"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "@/store";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated, selectLanguage } from "@/store/selectors";
import { dairyTheme } from "@/theme/theme";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ToastProvider } from "@/components/common/ToastProvider";
import { PwaProvider } from "@/components/pwa/PwaProvider";
import { PinLockScreen } from "@/components/auth/PinLockScreen";

function HydrationSplash() {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2.5,
        bgcolor: "#F6F8F7",
      }}
    >
      <BrandLogo size="lg" />
      <CircularProgress size={28} sx={{ color: "#0D6E4E" }} />
    </Box>
  );
}

function AuthGate({ children }: { children: ReactNode }) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const language = useAppSelector(selectLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  if (!isAuthenticated) {
    return <PinLockScreen />;
  }

  return <>{children}</>;
}

const emptySubscribe = () => () => {};

export function AppProviders({ children }: { children: ReactNode }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    const flushPersistor = () => {
      void persistor.flush();
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushPersistor();
      }
    };

    window.addEventListener("pagehide", flushPersistor);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.removeEventListener("pagehide", flushPersistor);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <AppRouterCacheProvider options={{ key: "mui" }}>
      <ThemeProvider theme={dairyTheme}>
        <CssBaseline />
        <Provider store={store}>
          {!mounted ? (
            <HydrationSplash />
          ) : (
            <PersistGate loading={<HydrationSplash />} persistor={persistor}>
              <PwaProvider>
                <ToastProvider>
                  <AuthGate>{children}</AuthGate>
                </ToastProvider>
              </PwaProvider>
            </PersistGate>
          )}
        </Provider>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
