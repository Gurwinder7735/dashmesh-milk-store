"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import {
  ArrowLeft,
  BookmarkCheck,
  Calendar,
  FileSpreadsheet,
  Printer,
  Settings,
  Share2,
  Trash2,
} from "lucide-react";
import type { GeneratedReport, MilkEntry, Supplier } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectMilkRates,
  selectReportsBySupplierId,
} from "@/store/selectors";
import { deleteReport, saveReport } from "@/features/reports/reportSlice";
import { useTranslation } from "@/i18n";
import {
  calculateSupplierBillReport,
  formatCurrency,
  getDefaultTenDayCycle,
  getTenDayCycleRange,
  type TenDayCycle,
} from "@/lib/billing";
import { formatDisplayDate } from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";
import { shareBill } from "@/lib/share";
import { useToast } from "@/components/common/ToastProvider";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { EmptyState } from "@/components/common/EmptyState";
import {
  BillStatementCard,
  type BillStatementData,
} from "@/components/reports/BillStatementCard";

interface SupplierBillReportProps {
  supplier: Supplier;
  entries: MilkEntry[];
}

export function SupplierBillReport({
  supplier,
  entries,
}: SupplierBillReportProps) {
  const dispatch = useAppDispatch();
  const rates = useAppSelector(selectMilkRates);
  const savedReports = useAppSelector(selectReportsBySupplierId(supplier.id));
  const { t, language } = useTranslation();
  const { showToast } = useToast();

  const defaultPeriod = useMemo(() => getDefaultTenDayCycle(), []);
  const [activeCycle, setActiveCycle] = useState<TenDayCycle>(defaultPeriod.cycle);
  const [selectedMonth, setSelectedMonth] = useState<string>(defaultPeriod.yearMonth);
  const [dateRange, setDateRange] = useState(() =>
    getTenDayCycleRange(defaultPeriod.cycle, defaultPeriod.yearMonth),
  );
  const [viewingSavedReport, setViewingSavedReport] =
    useState<GeneratedReport | null>(null);
  const [deletingReport, setDeletingReport] =
    useState<GeneratedReport | null>(null);

  const handleSelectCycle = (cycle: Exclude<TenDayCycle, "CUSTOM">) => {
    setViewingSavedReport(null);
    setActiveCycle(cycle);
    setDateRange(getTenDayCycleRange(cycle, selectedMonth));
  };

  const handleMonthChange = (nextMonth: string) => {
    setViewingSavedReport(null);
    setSelectedMonth(nextMonth);
    if (
      activeCycle === "CYCLE_1" ||
      activeCycle === "CYCLE_2" ||
      activeCycle === "CYCLE_3" ||
      activeCycle === "FULL_MONTH"
    ) {
      setDateRange(getTenDayCycleRange(activeCycle, nextMonth));
    }
  };

  const handleCustomDateChange = (field: "startDate" | "endDate", val: string) => {
    setViewingSavedReport(null);
    setActiveCycle("CUSTOM");
    setDateRange((prev) => ({ ...prev, [field]: val }));
  };

  const liveReport = useMemo(
    () =>
      calculateSupplierBillReport(
        entries,
        supplier.id,
        dateRange.startDate,
        dateRange.endDate,
        rates,
      ),
    [dateRange.endDate, dateRange.startDate, entries, rates, supplier.id],
  );

  const liveBillData: BillStatementData = useMemo(
    () => ({
      supplierName: supplier.name,
      supplierMobile: supplier.mobile,
      supplierAddress: supplier.address,
      startDate: liveReport.startDate,
      endDate: liveReport.endDate,
      rates: liveReport.rates,
      entryCount: liveReport.entryCount,
      totalGrams: liveReport.totalGrams,
      cowGrams: liveReport.cowGrams,
      buffaloGrams: liveReport.buffaloGrams,
      morningGrams: liveReport.morningGrams,
      eveningGrams: liveReport.eveningGrams,
      cowAmount: liveReport.cowAmount,
      buffaloAmount: liveReport.buffaloAmount,
      totalAmount: liveReport.totalAmount,
      weightedAvgFat: liveReport.weightedAvgFat,
      items: liveReport.items.map((line) => ({
        id: line.entry.id,
        date: line.entry.date,
        session: line.entry.session,
        milkType: line.entry.milkType,
        quantityGrams: line.entry.quantityGrams,
        fat: line.entry.fat,
        ratePerKg: line.ratePerKg,
        amount: line.amount,
      })),
    }),
    [liveReport, supplier.address, supplier.mobile, supplier.name],
  );

  const activeBillData: BillStatementData = useMemo(() => {
    if (!viewingSavedReport) return liveBillData;
    return {
      supplierName: viewingSavedReport.supplierName,
      supplierMobile: viewingSavedReport.supplierMobile,
      supplierAddress: viewingSavedReport.supplierAddress,
      startDate: viewingSavedReport.startDate,
      endDate: viewingSavedReport.endDate,
      generatedDate: viewingSavedReport.createdAt.slice(0, 10),
      rates: viewingSavedReport.rates,
      entryCount: viewingSavedReport.entryCount,
      totalGrams: viewingSavedReport.totalGrams,
      cowGrams: viewingSavedReport.cowGrams,
      buffaloGrams: viewingSavedReport.buffaloGrams,
      morningGrams: viewingSavedReport.morningGrams,
      eveningGrams: viewingSavedReport.eveningGrams,
      cowAmount: viewingSavedReport.cowAmount,
      buffaloAmount: viewingSavedReport.buffaloAmount,
      totalAmount: viewingSavedReport.totalAmount,
      weightedAvgFat: viewingSavedReport.weightedAvgFat,
      items: viewingSavedReport.items,
    };
  }, [liveBillData, viewingSavedReport]);

  const handleSaveReport = () => {
    dispatch(
      saveReport({
        supplierId: supplier.id,
        supplierName: supplier.name,
        supplierMobile: supplier.mobile,
        supplierAddress: supplier.address,
        startDate: liveBillData.startDate,
        endDate: liveBillData.endDate,
        rates: liveBillData.rates,
        entryCount: liveBillData.entryCount,
        totalGrams: liveBillData.totalGrams,
        cowGrams: liveBillData.cowGrams,
        buffaloGrams: liveBillData.buffaloGrams,
        morningGrams: liveBillData.morningGrams,
        eveningGrams: liveBillData.eveningGrams,
        cowAmount: liveBillData.cowAmount,
        buffaloAmount: liveBillData.buffaloAmount,
        totalAmount: liveBillData.totalAmount,
        weightedAvgFat: liveBillData.weightedAvgFat,
        items: liveBillData.items,
      }),
    );
    showToast(t("reports.reportSavedSuccess"), "success");
  };

  const handleShare = async (bill: BillStatementData) => {
    const outcome = await shareBill(bill, language);
    if (outcome === "copied") {
      showToast(t("reports.reportCopied"), "success");
    }
  };

  const handleConfirmDeleteReport = () => {
    if (!deletingReport) return;
    if (viewingSavedReport?.id === deletingReport.id) {
      setViewingSavedReport(null);
    }
    dispatch(deleteReport(deletingReport.id));
    showToast(t("reports.reportDeletedSuccess"), "success");
    setDeletingReport(null);
  };

  const cycleChips: { key: Exclude<TenDayCycle, "CUSTOM">; label: string }[] = [
    { key: "CYCLE_1", label: t("reports.cycle1") },
    { key: "CYCLE_2", label: t("reports.cycle2") },
    { key: "CYCLE_3", label: t("reports.cycle3") },
    { key: "FULL_MONTH", label: t("reports.fullMonth") },
    { key: "LAST_10_DAYS", label: t("reports.last10Days") },
  ];

  return (
    <Stack spacing={2.5}>
      {/* Top Action Bar: Save, Share, Print/PDF */}
      <Card
        className="no-print"
        sx={{
          p: { xs: 2, sm: 2.5 },
          bgcolor: "#ECFDF5",
          borderColor: "#A7F3D0",
        }}
      >
        <Stack spacing={1.5}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: "#064E3B" }}>
                {t("reports.title")}
              </Typography>
              <Typography variant="body2" sx={{ color: "#065F46", fontWeight: 500 }}>
                {formatDisplayDate(activeBillData.startDate, language)} –{" "}
                {formatDisplayDate(activeBillData.endDate, language)}
              </Typography>
            </Box>

            {viewingSavedReport ? (
              <Button
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<ArrowLeft size={16} />}
                onClick={() => setViewingSavedReport(null)}
                sx={{ bgcolor: "#FFFFFF" }}
              >
                {t("reports.backToGenerator")}
              </Button>
            ) : (
              <Button
                component={Link}
                href="/settings"
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<Settings size={16} />}
                sx={{ bgcolor: "#FFFFFF" }}
              >
                {t("reports.changeRates")}
              </Button>
            )}
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: 1.25,
            }}
          >
            {!viewingSavedReport && (
              <Button
                variant="outlined"
                color="primary"
                size="large"
                startIcon={<BookmarkCheck size={19} />}
                disabled={liveBillData.entryCount === 0}
                onClick={handleSaveReport}
                sx={{ bgcolor: "#FFFFFF" }}
              >
                {t("reports.saveReport")}
              </Button>
            )}

            <Button
              variant="outlined"
              color="primary"
              size="large"
              startIcon={<Share2 size={19} />}
              disabled={activeBillData.entryCount === 0}
              onClick={() => void handleShare(activeBillData)}
              sx={{ bgcolor: "#FFFFFF" }}
            >
              {t("reports.shareReport")}
            </Button>

            <Button
              variant="contained"
              color="primary"
              size="large"
              startIcon={<Printer size={19} />}
              onClick={() => window.print()}
            >
              {t("reports.printPdf")}
            </Button>
          </Box>
        </Stack>
      </Card>

      {/* Period & Date Range Controls */}
      {!viewingSavedReport && (
        <Card className="no-print" sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Calendar size={19} color="#0D6E4E" />
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {t("reports.selectPeriod")}
                </Typography>
              </Box>

              <TextField
                type="month"
                size="small"
                label={t("reports.monthLabel")}
                value={selectedMonth}
                onChange={(e) => handleMonthChange(e.target.value)}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
                sx={{ minWidth: 180 }}
              />
            </Box>

            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
              {cycleChips.map((chip) => (
                <Chip
                  key={chip.key}
                  label={chip.label}
                  clickable
                  onClick={() => handleSelectCycle(chip.key)}
                  color={activeCycle === chip.key ? "primary" : "default"}
                  variant={activeCycle === chip.key ? "filled" : "outlined"}
                  sx={{ minHeight: 40, px: 0.75 }}
                />
              ))}
              <Chip
                label={t("reports.customRange")}
                clickable
                onClick={() => setActiveCycle("CUSTOM")}
                color={activeCycle === "CUSTOM" ? "primary" : "default"}
                variant={activeCycle === "CUSTOM" ? "filled" : "outlined"}
                sx={{ minHeight: 40, px: 0.75 }}
              />
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.5,
              }}
            >
              <TextField
                type="date"
                label={t("reports.fromDate")}
                value={dateRange.startDate}
                onChange={(e) => handleCustomDateChange("startDate", e.target.value)}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
              />
              <TextField
                type="date"
                label={t("reports.toDate")}
                value={dateRange.endDate}
                onChange={(e) => handleCustomDateChange("endDate", e.target.value)}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
              />
            </Box>
          </Stack>
        </Card>
      )}

      {/* Printable Bill Statement */}
      <BillStatementCard bill={activeBillData} />

      {/* Saved Reports List for this Supplier */}
      <Box className="no-print">
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
          {t("reports.savedReportsTitle")}
        </Typography>

        {savedReports.length === 0 ? (
          <EmptyState
            icon={<FileSpreadsheet size={28} />}
            title={t("reports.noSavedReportsTitle")}
            description={t("reports.noSavedReportsDesc")}
          />
        ) : (
          <Stack spacing={1.5}>
            {savedReports.map((saved) => (
              <Card
                key={saved.id}
                sx={{
                  p: 2,
                  borderColor:
                    viewingSavedReport?.id === saved.id ? "#0D6E4E" : "#E2E8F0",
                  bgcolor:
                    viewingSavedReport?.id === saved.id ? "#ECFDF5" : "#FFFFFF",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 1.5,
                  }}
                >
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                      {formatDisplayDate(saved.startDate, language)} –{" "}
                      {formatDisplayDate(saved.endDate, language)}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {formatQuantity(saved.totalGrams, language)} •{" "}
                      {t("suppliers.entriesCount", { count: saved.entryCount })}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {t("reports.savedOn")}:{" "}
                      {formatDisplayDate(saved.createdAt.slice(0, 10), language)}
                    </Typography>
                  </Box>

                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#0D6E4E" }}>
                    {formatCurrency(saved.totalAmount)}
                  </Typography>
                </Box>

                <Stack direction="row" spacing={1} sx={{ mt: 1.5 }} useFlexGap>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => {
                      setViewingSavedReport(saved);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    {t("reports.viewSavedBill")}
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<Share2 size={16} />}
                    onClick={() => void handleShare(saved)}
                  >
                    {t("reports.shareReport")}
                  </Button>
                  <IconButton
                    color="error"
                    size="small"
                    aria-label={t("app.delete")}
                    onClick={() => setDeletingReport(saved)}
                    sx={{ ml: "auto", bgcolor: "#FEF2F2", borderRadius: "10px" }}
                  >
                    <Trash2 size={18} />
                  </IconButton>
                </Stack>
              </Card>
            ))}
          </Stack>
        )}
      </Box>

      <ConfirmDialog
        open={Boolean(deletingReport)}
        onClose={() => setDeletingReport(null)}
        title={t("reports.deleteReportTitle")}
        message={
          deletingReport
            ? t("reports.deleteReportMessage", {
                name: deletingReport.supplierName,
                period: `${formatDisplayDate(deletingReport.startDate, language)} – ${formatDisplayDate(deletingReport.endDate, language)}`,
              })
            : ""
        }
        cancelLabel={t("app.cancel")}
        confirmLabel={t("app.delete")}
        onConfirm={handleConfirmDeleteReport}
      />
    </Stack>
  );
}
