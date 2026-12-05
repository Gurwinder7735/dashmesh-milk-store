"use client";

import { useMemo, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import {
  Calendar,
  Droplets,
  IndianRupee,
  Milk,
  Moon,
  Printer,
  Settings,
  Sun,
} from "lucide-react";
import type { MilkEntry, Supplier } from "@/types";
import { useAppSelector } from "@/store/hooks";
import { selectMilkRates } from "@/store/selectors";
import { useTranslation } from "@/i18n";
import {
  calculateSupplierBillReport,
  formatCurrency,
  getDefaultTenDayCycle,
  getTenDayCycleRange,
  type TenDayCycle,
} from "@/lib/billing";
import { formatDisplayDate, getTodayDateString } from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";
import { BrandLogo } from "@/components/common/BrandLogo";
import { EmptyState } from "@/components/common/EmptyState";

interface SupplierBillReportProps {
  supplier: Supplier;
  entries: MilkEntry[];
}

export function SupplierBillReport({
  supplier,
  entries,
}: SupplierBillReportProps) {
  const rates = useAppSelector(selectMilkRates);
  const { t, language, getSessionLabel, getMilkTypeLabel } = useTranslation();

  const defaultPeriod = useMemo(() => getDefaultTenDayCycle(), []);
  const [activeCycle, setActiveCycle] = useState<TenDayCycle>(defaultPeriod.cycle);
  const [selectedMonth, setSelectedMonth] = useState<string>(defaultPeriod.yearMonth);
  const [dateRange, setDateRange] = useState(() =>
    getTenDayCycleRange(defaultPeriod.cycle, defaultPeriod.yearMonth),
  );

  const handleSelectCycle = (cycle: Exclude<TenDayCycle, "CUSTOM">) => {
    setActiveCycle(cycle);
    setDateRange(getTenDayCycleRange(cycle, selectedMonth));
  };

  const handleMonthChange = (nextMonth: string) => {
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
    setActiveCycle("CUSTOM");
    setDateRange((prev) => ({ ...prev, [field]: val }));
  };

  const report = useMemo(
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

  const today = getTodayDateString();

  const cycleChips: { key: Exclude<TenDayCycle, "CUSTOM">; label: string }[] = [
    { key: "CYCLE_1", label: t("reports.cycle1") },
    { key: "CYCLE_2", label: t("reports.cycle2") },
    { key: "CYCLE_3", label: t("reports.cycle3") },
    { key: "FULL_MONTH", label: t("reports.fullMonth") },
    { key: "LAST_10_DAYS", label: t("reports.last10Days") },
  ];

  return (
    <Stack spacing={2.5}>
      {/* Top Action Bar with Print / PDF Option */}
      <Card
        className="no-print"
        sx={{
          p: { xs: 2, sm: 2.5 },
          bgcolor: "#ECFDF5",
          borderColor: "#A7F3D0",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.5,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: "#064E3B" }}>
              {t("reports.title")}
            </Typography>
            <Typography variant="body2" sx={{ color: "#065F46", fontWeight: 500 }}>
              {formatDisplayDate(report.startDate, language)} –{" "}
              {formatDisplayDate(report.endDate, language)}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            <Button
              component={Link}
              href="/settings"
              variant="outlined"
              color="primary"
              size="medium"
              startIcon={<Settings size={17} />}
              sx={{ bgcolor: "#FFFFFF" }}
            >
              {t("reports.changeRates")}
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
          </Stack>
        </Box>
      </Card>

      {/* 10-Day Cycle & Date Range Controls */}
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

      {/* Printable Bill Statement */}
      <Card
        sx={{
          p: { xs: 2.25, sm: 3.5 },
          border: "1px solid #CBD5E1",
          boxShadow: "0 4px 18px rgba(15, 23, 42, 0.05)",
        }}
      >
        {/* Bill Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
            pb: 2,
            borderBottom: "2px solid #0D6E4E",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <BrandLogo size="md" />
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#064E3B" }}>
                {t("app.name")}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
                {t("reports.billStatement")}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600 }}>
              {t("reports.period")}:{" "}
              <Box component="span" sx={{ color: "text.primary", fontWeight: 700 }}>
                {formatDisplayDate(report.startDate, language)} –{" "}
                {formatDisplayDate(report.endDate, language)}
              </Box>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              {t("reports.generatedOn")}: {formatDisplayDate(today, language)}
            </Typography>
          </Box>
        </Box>

        {/* Supplier Info & Applied Rates Strip */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
            py: 2,
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
              {t("reports.supplierInfo")}
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, mt: 0.25 }}>
              {supplier.name}
            </Typography>
            {supplier.mobile && (
              <Typography variant="body2" color="text.secondary">
                {supplier.mobile}
              </Typography>
            )}
            {supplier.address && (
              <Typography variant="body2" color="text.secondary">
                {supplier.address}
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              bgcolor: "#F8FAFC",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              p: 1.5,
            }}
          >
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
              {t("reports.appliedRates")}
            </Typography>
            <Stack spacing={0.5} sx={{ mt: 0.5 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {t("reports.cowRateShort")}:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 800, color: "#075985" }}>
                  {formatCurrency(report.rates.cowFatRate)} {t("reports.perFat")}
                </Typography>
              </Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {t("reports.buffaloRateShort")}:
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 800, color: "#065F46" }}>
                  {formatCurrency(report.rates.buffaloFatRate)} {t("reports.perFat")}
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Box>

        {/* Bill Summary KPI Grid */}
        <Grid container spacing={1.5} sx={{ my: 2.5 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: "14px",
                bgcolor: "#0D6E4E",
                color: "#FFFFFF",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.88)", fontWeight: 600 }}>
                  {t("reports.totalPayable")}
                </Typography>
                <IndianRupee size={20} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, mt: 1 }}>
                {formatCurrency(report.totalAmount)}
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 2,
                borderRadius: "14px",
                bgcolor: "#ECFDF5",
                border: "1px solid #A7F3D0",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="body2" sx={{ color: "#065F46", fontWeight: 700 }}>
                  {t("suppliers.totalMilk")}
                </Typography>
                <Droplets size={20} color="#0D6E4E" />
              </Box>
              <Box sx={{ mt: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: "#064E3B" }}>
                  {formatQuantity(report.totalGrams, language)}
                </Typography>
                <Typography variant="caption" sx={{ color: "#065F46", fontWeight: 600 }}>
                  {t("suppliers.entriesCount", { count: report.entryCount })} •{" "}
                  {t("reports.avgFat")}: {report.weightedAvgFat}%
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#F0F9FF",
                border: "1px solid #BAE6FD",
                height: "100%",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "#0369A1" }}>
                <Milk size={16} />
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {t("suppliers.cowTotal")}
                </Typography>
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mt: 0.5, color: "#0C4A6E" }}>
                {formatQuantity(report.cowGrams, language)}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: "#0284C7" }}>
                {formatCurrency(report.cowAmount)}
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#ECFDF5",
                border: "1px solid #A7F3D0",
                height: "100%",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "#065F46" }}>
                <Milk size={16} />
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {t("suppliers.buffaloTotal")}
                </Typography>
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mt: 0.5, color: "#064E3B" }}>
                {formatQuantity(report.buffaloGrams, language)}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: "#0D6E4E" }}>
                {formatCurrency(report.buffaloAmount)}
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#FFFBEB",
                border: "1px solid #FDE68A",
                height: "100%",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "#92400E" }}>
                <Sun size={16} />
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {t("suppliers.morningTotal")}
                </Typography>
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mt: 0.5, color: "#78350F" }}>
                {formatQuantity(report.morningGrams, language)}
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#F5F3FF",
                border: "1px solid #DDD6FE",
                height: "100%",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "#5B21B6" }}>
                <Moon size={16} />
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {t("suppliers.eveningTotal")}
                </Typography>
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mt: 0.5, color: "#4C1D95" }}>
                {formatQuantity(report.eveningGrams, language)}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        {/* Entries Breakdown */}
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>
          {t("reports.entriesBreakdown")}
        </Typography>

        {report.items.length === 0 ? (
          <EmptyState
            icon={<Milk size={28} />}
            title={t("reports.noBillEntriesTitle")}
            description={t("reports.noBillEntriesDesc")}
          />
        ) : (
          <>
            {/* Mobile Friendly Cards (hidden on sm+ and hidden on print) */}
            <Stack
              spacing={1.25}
              className="bill-mobile-cards"
              sx={{ display: { xs: "flex", sm: "none" } }}
            >
              {report.items.map(({ entry, ratePerKg, amount }) => {
                const isMorning = entry.session === "MORNING";
                const isCow = entry.milkType === "COW";

                return (
                  <Box
                    key={entry.id}
                    sx={{
                      p: 1.75,
                      borderRadius: "14px",
                      border: "1px solid #E2E8F0",
                      bgcolor: "#F8FAFC",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 1,
                      }}
                    >
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                          {formatDisplayDate(entry.date, language)}
                        </Typography>
                        <Stack direction="row" spacing={0.75} sx={{ mt: 0.5 }}>
                          <Chip
                            size="small"
                            label={getSessionLabel(entry.session)}
                            sx={{
                              minHeight: 28,
                              fontSize: "0.8rem",
                              bgcolor: isMorning ? "#FEF3C7" : "#EDE9FE",
                              color: isMorning ? "#92400E" : "#5B21B6",
                            }}
                          />
                          <Chip
                            size="small"
                            label={getMilkTypeLabel(entry.milkType)}
                            sx={{
                              minHeight: 28,
                              fontSize: "0.8rem",
                              bgcolor: isCow ? "#E0F2FE" : "#ECFDF5",
                              color: isCow ? "#075985" : "#065F46",
                            }}
                          />
                        </Stack>
                      </Box>

                      <Box sx={{ textAlign: "right" }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: "#0D6E4E" }}>
                          {formatCurrency(amount)}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          {formatQuantity(entry.quantityGrams, language)}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mt: 1,
                        pt: 1,
                        borderTop: "1px solid #E2E8F0",
                        color: "text.secondary",
                      }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {t("reports.fatCol")}: {entry.fat}%
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        {t("reports.ratePerKgCol")}: {formatCurrency(ratePerKg)}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Stack>

            {/* Desktop & Print Statement Table */}
            <Box
              className="bill-desktop-table"
              sx={{
                display: { xs: "none", sm: "block" },
                overflowX: "auto",
              }}
            >
              <Table size="small" aria-label={t("reports.entriesBreakdown")}>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F1F5F9" }}>
                    <TableCell sx={{ fontWeight: 800 }}>{t("reports.dateCol")}</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>{t("reports.sessionCol")}</TableCell>
                    <TableCell sx={{ fontWeight: 800 }}>{t("reports.typeCol")}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>
                      {t("reports.qtyCol")}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>
                      {t("reports.fatCol")}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>
                      {t("reports.ratePerKgCol")}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800 }}>
                      {t("reports.amountCol")}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {report.items.map(({ entry, ratePerKg, amount }) => (
                    <TableRow key={entry.id}>
                      <TableCell sx={{ whiteSpace: "nowrap", fontWeight: 600 }}>
                        {formatDisplayDate(entry.date, language)}
                      </TableCell>
                      <TableCell>{getSessionLabel(entry.session)}</TableCell>
                      <TableCell>{getMilkTypeLabel(entry.milkType)}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                        {formatQuantity(entry.quantityGrams, language)}
                      </TableCell>
                      <TableCell align="right">{entry.fat}%</TableCell>
                      <TableCell align="right">{formatCurrency(ratePerKg)}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 700, color: "#064E3B" }}>
                        {formatCurrency(amount)}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow sx={{ bgcolor: "#ECFDF5" }}>
                    <TableCell colSpan={3} sx={{ fontWeight: 800, color: "#064E3B" }}>
                      {t("reports.totalRow")} ({report.entryCount})
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 800, color: "#064E3B" }}>
                      {formatQuantity(report.totalGrams, language)}
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, color: "#064E3B" }}>
                      {report.weightedAvgFat}%
                    </TableCell>
                    <TableCell />
                    <TableCell
                      align="right"
                      sx={{ fontWeight: 800, fontSize: "1.05rem", color: "#064E3B" }}
                    >
                      {formatCurrency(report.totalAmount)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </Box>
          </>
        )}
      </Card>
    </Stack>
  );
}
