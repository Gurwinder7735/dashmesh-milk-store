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
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ClipboardList,
  Droplets,
  Milk,
  Moon,
  Plus,
  Sun,
  UserPlus,
  Users,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectDashboardSummary,
  selectRecentMilkEntries,
  selectSupplierMap,
} from "@/store/selectors";
import { addSupplier } from "@/features/suppliers/supplierSlice";
import { useTranslation } from "@/i18n";
import { formatFullDisplayDate, getTimeGreetingKey, getTodayDateString } from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";
import type { SupplierFormValues } from "@/lib/validation";
import { SummaryCard } from "@/components/common/SummaryCard";
import { EmptyState } from "@/components/common/EmptyState";
import { useToast } from "@/components/common/ToastProvider";
import { SupplierFormDialog } from "@/components/suppliers/SupplierForm";
import { MilkEntryCard } from "@/components/milk-entries/MilkEntryCard";

export function DashboardView() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { t, language } = useTranslation();
  const { showToast } = useToast();

  const summary = useAppSelector(selectDashboardSummary);
  const recentEntries = useAppSelector(selectRecentMilkEntries(5));
  const supplierMap = useAppSelector(selectSupplierMap);

  const [addSupplierOpen, setAddSupplierOpen] = useState(false);

  const todayDate = getTodayDateString();
  const greetingKey = getTimeGreetingKey();

  const handleAddSupplier = (values: SupplierFormValues) => {
    dispatch(addSupplier(values));
    showToast(t("suppliers.addedSuccess"), "success");
    setAddSupplierOpen(false);
  };

  return (
    <Stack spacing={3}>
      {/* Greeting & Date Banner */}
      <Card
        sx={{
          p: { xs: 2.25, sm: 3 },
          background: "linear-gradient(135deg, #064E3B 0%, #0D6E4E 100%)",
          color: "#FFFFFF",
          border: "none",
          boxShadow: "0 8px 24px rgba(13, 110, 78, 0.18)",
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

      {/* Summary Cards */}
      <Grid container spacing={2}>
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
            title={t("dashboard.todayTotalMilk")}
            value={formatQuantity(summary.todayTotalGrams, language)}
            icon={<Droplets size={22} />}
            highlight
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

      {/* Quick Actions */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
          {t("dashboard.quickActions")}
        </Typography>
        <Grid container spacing={1.5}>
          <Grid size={{ xs: 6, sm: 3 }}>
            <Button
              component={Link}
              href="/entries/new"
              variant="contained"
              fullWidth
              size="large"
              startIcon={<Plus size={20} />}
              sx={{
                minHeight: 60,
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 0.5, sm: 1 },
                py: 1.5,
                textAlign: "center",
                lineHeight: 1.25,
              }}
            >
              {t("dashboard.addMilkEntry")}
            </Button>
          </Grid>

          <Grid size={{ xs: 6, sm: 3 }}>
            <Button
              variant="outlined"
              color="primary"
              fullWidth
              size="large"
              startIcon={<UserPlus size={20} />}
              onClick={() => setAddSupplierOpen(true)}
              sx={{
                minHeight: 60,
                bgcolor: "#FFFFFF",
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 0.5, sm: 1 },
                py: 1.5,
                textAlign: "center",
                lineHeight: 1.25,
              }}
            >
              {t("dashboard.addSupplier")}
            </Button>
          </Grid>

          <Grid size={{ xs: 6, sm: 3 }}>
            <Button
              component={Link}
              href="/suppliers"
              variant="outlined"
              color="inherit"
              fullWidth
              size="large"
              startIcon={<Users size={20} />}
              sx={{
                minHeight: 60,
                bgcolor: "#FFFFFF",
                borderColor: "#CBD5E1",
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 0.5, sm: 1 },
                py: 1.5,
                textAlign: "center",
                lineHeight: 1.25,
              }}
            >
              {t("dashboard.viewSuppliers")}
            </Button>
          </Grid>

          <Grid size={{ xs: 6, sm: 3 }}>
            <Button
              component={Link}
              href="/entries"
              variant="outlined"
              color="inherit"
              fullWidth
              size="large"
              startIcon={<ClipboardList size={20} />}
              sx={{
                minHeight: 60,
                bgcolor: "#FFFFFF",
                borderColor: "#CBD5E1",
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 0.5, sm: 1 },
                py: 1.5,
                textAlign: "center",
                lineHeight: 1.25,
              }}
            >
              {t("dashboard.viewAllEntries")}
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Recent Entries */}
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {t("dashboard.recentEntries")}
          </Typography>
          {recentEntries.length > 0 && (
            <Button
              component={Link}
              href="/entries"
              variant="text"
              endIcon={<ArrowRight size={17} />}
              sx={{ minHeight: 40 }}
            >
              {t("dashboard.viewAllEntries")}
            </Button>
          )}
        </Box>

        {recentEntries.length === 0 ? (
          <EmptyState
            icon={<Milk size={30} />}
            title={t("dashboard.noEntriesTitle")}
            description={t("dashboard.noEntriesDesc")}
            actionLabel={t("dashboard.addMilkEntry")}
            onAction={() => router.push("/entries/new")}
          />
        ) : (
          <Stack spacing={1.5}>
            {recentEntries.map((entry) => (
              <MilkEntryCard
                key={entry.id}
                entry={entry}
                supplierName={
                  supplierMap[entry.supplierId] ?? t("entries.unknownSupplier")
                }
              />
            ))}
          </Stack>
        )}
      </Box>

      <SupplierFormDialog
        open={addSupplierOpen}
        onClose={() => setAddSupplierOpen(false)}
        onSubmit={handleAddSupplier}
      />
    </Stack>
  );
}
