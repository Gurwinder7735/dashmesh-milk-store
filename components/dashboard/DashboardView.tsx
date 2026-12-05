"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import {
  ClipboardList,
  Droplets,
  FileSpreadsheet,
  Moon,
  Plus,
  Sun,
  UserPlus,
  Users,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectDashboardSummary } from "@/store/selectors";
import { addSupplier } from "@/features/suppliers/supplierSlice";
import { useTranslation } from "@/i18n";
import {
  formatFullDisplayDate,
  getTimeGreetingKey,
  getTodayDateString,
} from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";
import type { SupplierFormValues } from "@/lib/validation";
import { SummaryCard } from "@/components/common/SummaryCard";
import { useToast } from "@/components/common/ToastProvider";
import { SupplierFormDialog } from "@/components/suppliers/SupplierForm";

export function DashboardView() {
  const dispatch = useAppDispatch();
  const { t, language } = useTranslation();
  const { showToast } = useToast();

  const summary = useAppSelector(selectDashboardSummary);

  const [addSupplierOpen, setAddSupplierOpen] = useState(false);

  const todayDate = getTodayDateString();
  const greetingKey = getTimeGreetingKey();

  const handleAddSupplier = (values: SupplierFormValues) => {
    dispatch(addSupplier(values));
    showToast(t("suppliers.addedSuccess"), "success");
    setAddSupplierOpen(false);
  };

  return (
    <Stack spacing={2.5}>
      {/* Greeting & Date Banner */}
      <Card
        sx={{
          p: { xs: 2.25, sm: 2.75 },
          background: "linear-gradient(135deg, #064E3B 0%, #0D6E4E 100%)",
          color: "#FFFFFF",
          border: "none",
          boxShadow: "0 8px 24px rgba(13, 110, 78, 0.16)",
        }}
      >
        <Typography
          variant="body2"
          sx={{ color: "rgba(255,255,255,0.85)", fontWeight: 600, mb: 0.5 }}
        >
          {formatFullDisplayDate(todayDate, language)}
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 800, color: "#FFFFFF" }}>
          {t(greetingKey)}
        </Typography>
      </Card>

      {summary.totalSuppliers === 0 && (
        <Alert
          severity="info"
          sx={{ borderRadius: "14px", fontWeight: 600 }}
          action={
            <Button
              size="small"
              variant="contained"
              onClick={() => setAddSupplierOpen(true)}
            >
              {t("dashboard.addSupplier")}
            </Button>
          }
        >
          {t("dashboard.noSuppliersBanner")}
        </Alert>
      )}

      {/* 4 Clean Daily Summary Cards */}
      <Grid container spacing={1.75}>
        <Grid size={{ xs: 6, sm: 6, md: 3 }}>
          <SummaryCard
            title={t("dashboard.todayTotalMilk")}
            value={formatQuantity(summary.todayTotalGrams, language)}
            icon={<Droplets size={22} />}
            highlight
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 6, md: 3 }}>
          <SummaryCard
            title={t("dashboard.totalSuppliers")}
            value={String(summary.totalSuppliers)}
            icon={<Users size={22} />}
            accentColor="#0D6E4E"
            accentBg="#ECFDF5"
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 6, md: 3 }}>
          <SummaryCard
            title={t("dashboard.morningMilk")}
            value={formatQuantity(summary.todayMorningGrams, language)}
            icon={<Sun size={22} />}
            accentColor="#D97706"
            accentBg="#FEF3C7"
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 6, md: 3 }}>
          <SummaryCard
            title={t("dashboard.eveningMilk")}
            value={formatQuantity(summary.todayEveningGrams, language)}
            icon={<Moon size={22} />}
            accentColor="#6D28D9"
            accentBg="#EDE9FE"
          />
        </Grid>
      </Grid>

      {/* Primary Daily Actions — Simple, Large, Effortless */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
          {t("dashboard.quickActions")}
        </Typography>

        <Stack spacing={1.5}>
          <Button
            component={Link}
            href="/entries/new"
            variant="contained"
            fullWidth
            size="large"
            startIcon={<Plus size={24} />}
            sx={{
              minHeight: 64,
              fontSize: "1.15rem",
              fontWeight: 800,
              borderRadius: "16px",
              boxShadow: "0 6px 18px rgba(13, 110, 78, 0.25)",
            }}
          >
            {t("dashboard.addMilkEntry")}
          </Button>

          <Grid container spacing={1.5}>
            <Grid size={{ xs: 6 }}>
              <Button
                variant="outlined"
                color="primary"
                fullWidth
                size="large"
                startIcon={<UserPlus size={21} />}
                onClick={() => setAddSupplierOpen(true)}
                sx={{
                  minHeight: 64,
                  bgcolor: "#FFFFFF",
                  flexDirection: "column",
                  gap: 0.5,
                  py: 1.5,
                  textAlign: "center",
                  lineHeight: 1.25,
                }}
              >
                {t("dashboard.addSupplier")}
              </Button>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Button
                component={Link}
                href="/suppliers"
                variant="outlined"
                color="inherit"
                fullWidth
                size="large"
                startIcon={<Users size={21} />}
                sx={{
                  minHeight: 64,
                  bgcolor: "#FFFFFF",
                  borderColor: "#CBD5E1",
                  flexDirection: "column",
                  gap: 0.5,
                  py: 1.5,
                  textAlign: "center",
                  lineHeight: 1.25,
                }}
              >
                {t("dashboard.viewSuppliers")}
              </Button>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Button
                component={Link}
                href="/entries"
                variant="outlined"
                color="inherit"
                fullWidth
                size="large"
                startIcon={<ClipboardList size={21} />}
                sx={{
                  minHeight: 64,
                  bgcolor: "#FFFFFF",
                  borderColor: "#CBD5E1",
                  flexDirection: "column",
                  gap: 0.5,
                  py: 1.5,
                  textAlign: "center",
                  lineHeight: 1.25,
                }}
              >
                {t("dashboard.viewAllEntries")}
              </Button>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Button
                component={Link}
                href="/reports"
                variant="outlined"
                color="primary"
                fullWidth
                size="large"
                startIcon={<FileSpreadsheet size={21} />}
                sx={{
                  minHeight: 64,
                  bgcolor: "#ECFDF5",
                  borderColor: "#A7F3D0",
                  flexDirection: "column",
                  gap: 0.5,
                  py: 1.5,
                  textAlign: "center",
                  lineHeight: 1.25,
                }}
              >
                {t("dashboard.savedBills")}
              </Button>
            </Grid>
          </Grid>
        </Stack>
      </Box>

      <SupplierFormDialog
        open={addSupplierOpen}
        onClose={() => setAddSupplierOpen(false)}
        onSubmit={handleAddSupplier}
      />
    </Stack>
  );
}
