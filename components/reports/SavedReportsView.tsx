"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ArrowLeft, FileSpreadsheet, Printer, Share2, Trash2 } from "lucide-react";
import type { GeneratedReport } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectReports } from "@/store/selectors";
import { deleteReport } from "@/features/reports/reportSlice";
import { useTranslation } from "@/i18n";
import { formatCurrency } from "@/lib/billing";
import { formatDisplayDate } from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";
import { shareBill } from "@/lib/share";
import { SearchInput } from "@/components/common/SearchInput";
import { EmptyState } from "@/components/common/EmptyState";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { useToast } from "@/components/common/ToastProvider";
import { BillStatementCard } from "./BillStatementCard";

export function SavedReportsView() {
  const dispatch = useAppDispatch();
  const reports = useAppSelector(selectReports);
  const { t, language } = useTranslation();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState<GeneratedReport | null>(
    null,
  );
  const [deletingReport, setDeletingReport] = useState<GeneratedReport | null>(
    null,
  );

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter((r) => r.supplierName.toLowerCase().includes(q));
  }, [reports, searchQuery]);

  const handleShare = async (report: GeneratedReport) => {
    const outcome = await shareBill(report, language);
    if (outcome === "copied") {
      showToast(t("reports.reportCopied"), "success");
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingReport) return;
    if (selectedReport?.id === deletingReport.id) {
      setSelectedReport(null);
    }
    dispatch(deleteReport(deletingReport.id));
    showToast(t("reports.reportDeletedSuccess"), "success");
    setDeletingReport(null);
  };

  if (selectedReport) {
    return (
      <Stack spacing={2.5}>
        <Card
          className="no-print"
          sx={{
            p: 2,
            bgcolor: "#ECFDF5",
            borderColor: "#A7F3D0",
          }}
        >
          <Stack spacing={1.5}>
            <Button
              variant="text"
              startIcon={<ArrowLeft size={18} />}
              onClick={() => setSelectedReport(null)}
              sx={{ alignSelf: "flex-start", px: 1 }}
            >
              {t("reports.savedReportsTitle")}
            </Button>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 1.25,
              }}
            >
              <Button
                variant="outlined"
                color="primary"
                size="large"
                startIcon={<Share2 size={19} />}
                onClick={() => void handleShare(selectedReport)}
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

        <BillStatementCard
          bill={{
            supplierName: selectedReport.supplierName,
            supplierMobile: selectedReport.supplierMobile,
            supplierAddress: selectedReport.supplierAddress,
            startDate: selectedReport.startDate,
            endDate: selectedReport.endDate,
            generatedDate: selectedReport.createdAt.slice(0, 10),
            rates: selectedReport.rates,
            entryCount: selectedReport.entryCount,
            totalGrams: selectedReport.totalGrams,
            cowGrams: selectedReport.cowGrams,
            buffaloGrams: selectedReport.buffaloGrams,
            morningGrams: selectedReport.morningGrams,
            eveningGrams: selectedReport.eveningGrams,
            cowAmount: selectedReport.cowAmount,
            buffaloAmount: selectedReport.buffaloAmount,
            totalAmount: selectedReport.totalAmount,
            weightedAvgFat: selectedReport.weightedAvgFat,
            items: selectedReport.items,
          }}
        />
      </Stack>
    );
  }

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          {t("reports.savedReportsTitle")}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
          {t("reports.savedReportsSubtitle")}
        </Typography>
      </Box>

      {reports.length > 0 && (
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder={t("entries.searchPlaceholder")}
        />
      )}

      {filteredReports.length === 0 ? (
        <EmptyState
          icon={<FileSpreadsheet size={30} />}
          title={t("reports.noSavedReportsTitle")}
          description={t("reports.noSavedReportsDesc")}
        />
      ) : (
        <Stack spacing={1.5}>
          {filteredReports.map((report) => (
            <Card key={report.id} sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 1.5,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    {report.supplierName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {formatDisplayDate(report.startDate, language)} –{" "}
                    {formatDisplayDate(report.endDate, language)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                    {formatQuantity(report.totalGrams, language)} •{" "}
                    {t("suppliers.entriesCount", { count: report.entryCount })}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {t("reports.savedOn")}:{" "}
                    {formatDisplayDate(report.createdAt.slice(0, 10), language)}
                  </Typography>
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 800, color: "#0D6E4E", flexShrink: 0 }}>
                  {formatCurrency(report.totalAmount)}
                </Typography>
              </Box>

              <Stack direction="row" spacing={1} sx={{ mt: 1.75 }} useFlexGap>
                <Button
                  variant="contained"
                  size="medium"
                  onClick={() => setSelectedReport(report)}
                >
                  {t("reports.viewSavedBill")}
                </Button>
                <Button
                  variant="outlined"
                  size="medium"
                  startIcon={<Share2 size={17} />}
                  onClick={() => void handleShare(report)}
                >
                  {t("reports.shareReport")}
                </Button>
                <IconButton
                  color="error"
                  aria-label={t("app.delete")}
                  onClick={() => setDeletingReport(report)}
                  sx={{ ml: "auto", bgcolor: "#FEF2F2", borderRadius: "12px" }}
                >
                  <Trash2 size={19} />
                </IconButton>
              </Stack>
            </Card>
          ))}
        </Stack>
      )}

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
        onConfirm={handleConfirmDelete}
      />
    </Stack>
  );
}
