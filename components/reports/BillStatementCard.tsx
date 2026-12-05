"use client";

import Box from "@mui/material/Box";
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
import Typography from "@mui/material/Typography";
import { Droplets, IndianRupee, Milk, Moon, Sun } from "lucide-react";
import type { GeneratedReportLine, MilkRates } from "@/types";
import { useTranslation } from "@/i18n";
import { formatCurrency } from "@/lib/billing";
import { formatDisplayDate, getTodayDateString } from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";
import { BrandLogo } from "@/components/common/BrandLogo";
import { EmptyState } from "@/components/common/EmptyState";

export interface BillStatementData {
  supplierName: string;
  supplierMobile?: string;
  supplierAddress?: string;
  startDate: string;
  endDate: string;
  generatedDate?: string;
  rates: MilkRates;
  entryCount: number;
  totalGrams: number;
  cowGrams: number;
  buffaloGrams: number;
  morningGrams: number;
  eveningGrams: number;
  cowAmount: number;
  buffaloAmount: number;
  totalAmount: number;
  weightedAvgFat: number;
  items: GeneratedReportLine[];
}

interface BillStatementCardProps {
  bill: BillStatementData;
}

export function BillStatementCard({ bill }: BillStatementCardProps) {
  const { t, language, getSessionLabel, getMilkTypeLabel } = useTranslation();
  const generatedDate = bill.generatedDate ?? getTodayDateString();

  return (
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
              {formatDisplayDate(bill.startDate, language)} –{" "}
              {formatDisplayDate(bill.endDate, language)}
            </Box>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
            {t("reports.generatedOn")}: {formatDisplayDate(generatedDate, language)}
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
            {bill.supplierName}
          </Typography>
          {bill.supplierMobile && (
            <Typography variant="body2" color="text.secondary">
              {bill.supplierMobile}
            </Typography>
          )}
          {bill.supplierAddress && (
            <Typography variant="body2" color="text.secondary">
              {bill.supplierAddress}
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
                {formatCurrency(bill.rates.cowFatRate)} {t("reports.perFat")}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {t("reports.buffaloRateShort")}:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 800, color: "#065F46" }}>
                {formatCurrency(bill.rates.buffaloFatRate)} {t("reports.perFat")}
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
              {formatCurrency(bill.totalAmount)}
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
                {formatQuantity(bill.totalGrams, language)}
              </Typography>
              <Typography variant="caption" sx={{ color: "#065F46", fontWeight: 600 }}>
                {t("suppliers.entriesCount", { count: bill.entryCount })} •{" "}
                {t("reports.avgFat")}: {bill.weightedAvgFat}%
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
              {formatQuantity(bill.cowGrams, language)}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#0284C7" }}>
              {formatCurrency(bill.cowAmount)}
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
              {formatQuantity(bill.buffaloGrams, language)}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#0D6E4E" }}>
              {formatCurrency(bill.buffaloAmount)}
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
              {formatQuantity(bill.morningGrams, language)}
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
              {formatQuantity(bill.eveningGrams, language)}
            </Typography>
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ my: 2 }} />

      {/* Entries Breakdown */}
      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>
        {t("reports.entriesBreakdown")}
      </Typography>

      {bill.items.length === 0 ? (
        <EmptyState
          icon={<Milk size={28} />}
          title={t("reports.noBillEntriesTitle")}
          description={t("reports.noBillEntriesDesc")}
        />
      ) : (
        <>
          <Stack
            spacing={1.25}
            className="bill-mobile-cards"
            sx={{ display: { xs: "flex", sm: "none" } }}
          >
            {bill.items.map((item) => {
              const isMorning = item.session === "MORNING";
              const isCow = item.milkType === "COW";

              return (
                <Box
                  key={item.id}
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
                        {formatDisplayDate(item.date, language)}
                      </Typography>
                      <Stack direction="row" spacing={0.75} sx={{ mt: 0.5 }}>
                        <Chip
                          size="small"
                          label={getSessionLabel(item.session)}
                          sx={{
                            minHeight: 28,
                            fontSize: "0.8rem",
                            bgcolor: isMorning ? "#FEF3C7" : "#EDE9FE",
                            color: isMorning ? "#92400E" : "#5B21B6",
                          }}
                        />
                        <Chip
                          size="small"
                          label={getMilkTypeLabel(item.milkType)}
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
                        {formatCurrency(item.amount)}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {formatQuantity(item.quantityGrams, language)}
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
                      {t("reports.fatCol")}: {item.fat}%
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      {t("reports.ratePerKgCol")}: {formatCurrency(item.ratePerKg)}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Stack>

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
                {bill.items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell sx={{ whiteSpace: "nowrap", fontWeight: 600 }}>
                      {formatDisplayDate(item.date, language)}
                    </TableCell>
                    <TableCell>{getSessionLabel(item.session)}</TableCell>
                    <TableCell>{getMilkTypeLabel(item.milkType)}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, whiteSpace: "nowrap" }}>
                      {formatQuantity(item.quantityGrams, language)}
                    </TableCell>
                    <TableCell align="right">{item.fat}%</TableCell>
                    <TableCell align="right">{formatCurrency(item.ratePerKg)}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 700, color: "#064E3B" }}>
                      {formatCurrency(item.amount)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow sx={{ bgcolor: "#ECFDF5" }}>
                  <TableCell colSpan={3} sx={{ fontWeight: 800, color: "#064E3B" }}>
                    {t("reports.totalRow")} ({bill.entryCount})
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 800, color: "#064E3B" }}>
                    {formatQuantity(bill.totalGrams, language)}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#064E3B" }}>
                    {bill.weightedAvgFat}%
                  </TableCell>
                  <TableCell />
                  <TableCell
                    align="right"
                    sx={{ fontWeight: 800, fontSize: "1.05rem", color: "#064E3B" }}
                  >
                    {formatCurrency(bill.totalAmount)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Box>
        </>
      )}
    </Card>
  );
}
