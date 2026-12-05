"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Droplets,
  FileSpreadsheet,
  FileText,
  MapPin,
  Milk,
  Moon,
  Pencil,
  Phone,
  Plus,
  Sun,
  User,
} from "lucide-react";
import type { MilkEntry } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectSupplierById,
  selectSupplierEntries,
  selectSupplierSummary,
} from "@/store/selectors";
import { updateSupplier } from "@/features/suppliers/supplierSlice";
import { deleteMilkEntry } from "@/features/milkEntries/milkEntrySlice";
import { useTranslation } from "@/i18n";
import { formatQuantity } from "@/lib/quantity";
import { formatDisplayDate } from "@/lib/date";
import type { SupplierFormValues } from "@/lib/validation";
import { SummaryCard } from "@/components/common/SummaryCard";
import { EmptyState } from "@/components/common/EmptyState";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { useToast } from "@/components/common/ToastProvider";
import { SupplierFormDialog } from "./SupplierForm";
import { SupplierBillReport } from "./SupplierBillReport";
import { MilkEntryCard } from "@/components/milk-entries/MilkEntryCard";
import { EditMilkEntryDialog } from "@/components/milk-entries/EditMilkEntryDialog";

interface SupplierDetailViewProps {
  supplierId: string;
}

export function SupplierDetailView({ supplierId }: SupplierDetailViewProps) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const { t, language } = useTranslation();
  const { showToast } = useToast();

  const supplier = useAppSelector(selectSupplierById(supplierId));
  const summary = useAppSelector(selectSupplierSummary(supplierId));
  const entries = useAppSelector(selectSupplierEntries(supplierId));

  const [activeTab, setActiveTab] = useState<"overview" | "bill">(
    searchParams.get("tab") === "bill" ? "bill" : "overview",
  );
  const [editSupplierOpen, setEditSupplierOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<MilkEntry | null>(null);
  const [deletingEntry, setDeletingEntry] = useState<MilkEntry | null>(null);

  if (!supplier) {
    return (
      <Stack spacing={2.5}>
        <Button
          component={Link}
          href="/suppliers"
          variant="text"
          startIcon={<ArrowLeft size={19} />}
          sx={{ alignSelf: "flex-start" }}
        >
          {t("app.back")}
        </Button>
        <EmptyState
          icon={<User size={30} />}
          title={t("suppliers.notFoundTitle")}
          description={t("suppliers.notFoundDesc")}
        />
      </Stack>
    );
  }

  const handleUpdateSupplier = (values: SupplierFormValues) => {
    dispatch(updateSupplier({ id: supplier.id, ...values }));
    showToast(t("suppliers.updatedSuccess"), "success");
    setEditSupplierOpen(false);
  };

  const handleConfirmDeleteEntry = () => {
    if (!deletingEntry) return;
    dispatch(deleteMilkEntry(deletingEntry.id));
    showToast(t("entries.deletedSuccess"), "success");
    setDeletingEntry(null);
  };

  return (
    <Stack spacing={2.5}>
      <Box
        className="no-print"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Button
          component={Link}
          href="/suppliers"
          variant="text"
          startIcon={<ArrowLeft size={19} />}
          sx={{ px: 1 }}
        >
          {t("suppliers.title")}
        </Button>

        <Button
          variant="outlined"
          size="medium"
          startIcon={<Pencil size={17} />}
          onClick={() => setEditSupplierOpen(true)}
        >
          {t("suppliers.editAction")}
        </Button>
      </Box>

      {/* Overview vs 10-Day Bill Tabs */}
      <Card className="no-print" sx={{ p: 0.75 }}>
        <Tabs
          value={activeTab}
          onChange={(_e, nextVal: "overview" | "bill") => setActiveTab(nextVal)}
          variant="fullWidth"
          sx={{
            minHeight: 48,
            "& .MuiTabs-indicator": {
              display: "none",
            },
            "& .MuiTab-root": {
              minHeight: 48,
              borderRadius: "12px",
              fontWeight: 700,
              fontSize: { xs: "0.9rem", sm: "1rem" },
              textTransform: "none",
              color: "text.secondary",
              "&.Mui-selected": {
                bgcolor: "#0D6E4E",
                color: "#FFFFFF",
              },
            },
          }}
        >
          <Tab value="overview" label={t("reports.overviewTab")} />
          <Tab
            value="bill"
            icon={<FileSpreadsheet size={18} />}
            iconPosition="start"
            label={t("reports.billTab")}
          />
        </Tabs>
      </Card>

      {activeTab === "bill" ? (
        <SupplierBillReport supplier={supplier} entries={entries} />
      ) : (
        <>

      {/* Supplier Info Card */}
      <Card sx={{ p: { xs: 2.25, sm: 3 } }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.75 }}>
          <Box
            sx={{
              width: 54,
              height: 54,
              borderRadius: "16px",
              bgcolor: "#ECFDF5",
              color: "#0D6E4E",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <User size={26} />
          </Box>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, wordBreak: "break-word" }}>
              {supplier.name}
            </Typography>
            <Stack spacing={0.75} sx={{ mt: 1 }}>
              {supplier.mobile && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
                  <Phone size={16} />
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {supplier.mobile}
                  </Typography>
                </Box>
              )}
              {supplier.address && (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
                  <MapPin size={16} />
                  <Typography variant="body1">{supplier.address}</Typography>
                </Box>
              )}
              {supplier.notes && (
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, color: "text.secondary" }}>
                  <FileText size={16} style={{ marginTop: 4, flexShrink: 0 }} />
                  <Typography variant="body2">{supplier.notes}</Typography>
                </Box>
              )}
            </Stack>
          </Box>
        </Box>

        <Button
          component={Link}
          href={`/entries/new?supplierId=${supplier.id}`}
          variant="contained"
          fullWidth
          size="large"
          startIcon={<Plus size={20} />}
          sx={{ mt: 2.5 }}
        >
          {t("dashboard.addMilkEntry")}
        </Button>
      </Card>

      {/* Summary Stats */}
      <Grid container spacing={1.5}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <SummaryCard
            title={t("suppliers.totalMilk")}
            value={formatQuantity(summary.totalGrams, language)}
            subtitle={t("suppliers.entriesCount", { count: summary.entryCount })}
            icon={<Droplets size={22} />}
            highlight
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4 }}>
          <SummaryCard
            title={t("suppliers.morningTotal")}
            value={formatQuantity(summary.morningGrams, language)}
            icon={<Sun size={22} />}
            accentColor="#D97706"
            accentBg="#FEF3C7"
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4 }}>
          <SummaryCard
            title={t("suppliers.eveningTotal")}
            value={formatQuantity(summary.eveningGrams, language)}
            icon={<Moon size={22} />}
            accentColor="#6D28D9"
            accentBg="#EDE9FE"
          />
        </Grid>
        <Grid size={{ xs: 6 }}>
          <SummaryCard
            title={t("suppliers.cowTotal")}
            value={formatQuantity(summary.cowGrams, language)}
            icon={<Milk size={22} />}
            accentColor="#0284C7"
            accentBg="#E0F2FE"
          />
        </Grid>
        <Grid size={{ xs: 6 }}>
          <SummaryCard
            title={t("suppliers.buffaloTotal")}
            value={formatQuantity(summary.buffaloGrams, language)}
            icon={<Milk size={22} />}
            accentColor="#0D6E4E"
            accentBg="#ECFDF5"
          />
        </Grid>
      </Grid>

      {/* Historical Milk Entries */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
          {t("suppliers.historyTitle")}
        </Typography>

        {entries.length === 0 ? (
          <EmptyState
            icon={<Milk size={28} />}
            title={t("suppliers.noHistoryTitle")}
            description={t("suppliers.noHistoryDesc")}
          />
        ) : (
          <Stack spacing={1.5}>
            {entries.map((entry) => (
              <MilkEntryCard
                key={entry.id}
                entry={entry}
                supplierName={supplier.name}
                showSupplierName={false}
                onEdit={setEditingEntry}
                onDelete={setDeletingEntry}
              />
            ))}
          </Stack>
        )}
      </Box>

      <EditMilkEntryDialog
        entry={editingEntry}
        onClose={() => setEditingEntry(null)}
      />

      <ConfirmDialog
        open={Boolean(deletingEntry)}
        onClose={() => setDeletingEntry(null)}
        title={t("entries.deleteConfirmTitle")}
        message={
          deletingEntry
            ? t("entries.deleteConfirmMessage", {
                name: supplier.name,
                date: formatDisplayDate(deletingEntry.date, language),
              })
            : ""
        }
        cancelLabel={t("app.cancel")}
        confirmLabel={t("app.delete")}
        onConfirm={handleConfirmDeleteEntry}
      />
        </>
      )}

      <SupplierFormDialog
        open={editSupplierOpen}
        onClose={() => setEditSupplierOpen(false)}
        onSubmit={handleUpdateSupplier}
        initialSupplier={supplier}
      />
    </Stack>
  );
}
