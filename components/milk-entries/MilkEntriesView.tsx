"use client";

import { useMemo, useState } from "react";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Calendar, ClipboardList, Plus, RotateCcw, SlidersHorizontal } from "lucide-react";
import type { MilkEntry, MilkSession, MilkType, Supplier } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectMilkEntries,
  selectSupplierMap,
  selectSuppliers,
} from "@/store/selectors";
import { deleteMilkEntry } from "@/features/milkEntries/milkEntrySlice";
import { useTranslation } from "@/i18n";
import { filterAndSortEntries, groupEntriesByDate } from "@/lib/calculations";
import {
  formatDateGroupLabel,
  formatDisplayDate,
  getTodayDateString,
  getYesterdayDateString,
} from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";
import { SearchInput } from "@/components/common/SearchInput";
import { EmptyState } from "@/components/common/EmptyState";
import { ConfirmDialog } from "@/components/common/ConfirmDialog";
import { useToast } from "@/components/common/ToastProvider";
import { MilkEntryCard } from "./MilkEntryCard";
import { EditMilkEntryDialog } from "./EditMilkEntryDialog";

export function MilkEntriesView() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const entries = useAppSelector(selectMilkEntries);
  const suppliers = useAppSelector(selectSuppliers);
  const supplierMap = useAppSelector(selectSupplierMap);
  const { t, language } = useTranslation();
  const { showToast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [supplierFilter, setSupplierFilter] = useState<string>("");
  const [sessionFilter, setSessionFilter] = useState<MilkSession | "ALL">("ALL");
  const [milkTypeFilter, setMilkTypeFilter] = useState<MilkType | "ALL">("ALL");
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  const [editingEntry, setEditingEntry] = useState<MilkEntry | null>(null);
  const [deletingEntry, setDeletingEntry] = useState<MilkEntry | null>(null);

  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    dateFilter !== "" ||
    supplierFilter !== "" ||
    sessionFilter !== "ALL" ||
    milkTypeFilter !== "ALL";

  const clearAllFilters = () => {
    setSearchQuery("");
    setDateFilter("");
    setSupplierFilter("");
    setSessionFilter("ALL");
    setMilkTypeFilter("ALL");
  };

  const filteredEntries = useMemo(
    () =>
      filterAndSortEntries(entries, supplierMap, {
        searchQuery,
        date: dateFilter || undefined,
        supplierId: supplierFilter || undefined,
        session: sessionFilter,
        milkType: milkTypeFilter,
      }),
    [dateFilter, entries, milkTypeFilter, searchQuery, sessionFilter, supplierFilter, supplierMap],
  );

  const groupedEntries = useMemo(
    () => groupEntriesByDate(filteredEntries),
    [filteredEntries],
  );

  const selectedSupplierOption: Supplier | null = useMemo(
    () => suppliers.find((s) => s.id === supplierFilter) ?? null,
    [supplierFilter, suppliers],
  );

  const handleConfirmDelete = () => {
    if (!deletingEntry) return;
    dispatch(deleteMilkEntry(deletingEntry.id));
    showToast(t("entries.deletedSuccess"), "success");
    setDeletingEntry(null);
  };

  return (
    <Stack spacing={2.5}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          flexWrap: "wrap",
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 800 }}>
          {t("entries.title")}
        </Typography>
        <Button
          component={Link}
          href="/entries/new"
          variant="contained"
          size="large"
          startIcon={<Plus size={20} />}
        >
          {t("dashboard.addMilkEntry")}
        </Button>
      </Box>

      {entries.length > 0 && (
        <Card sx={{ p: { xs: 2, sm: 2.5 } }}>
          <Stack spacing={2}>
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder={t("entries.searchPlaceholder")}
            />

            {/* Quick Date Chips + More Filters Toggle */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
                <Chip
                  icon={<Calendar size={15} />}
                  label={t("entries.allDates")}
                  clickable
                  onClick={() => setDateFilter("")}
                  color={dateFilter === "" ? "primary" : "default"}
                  variant={dateFilter === "" ? "filled" : "outlined"}
                />
                <Chip
                  label={t("app.today")}
                  clickable
                  onClick={() => setDateFilter(today)}
                  color={dateFilter === today ? "primary" : "default"}
                  variant={dateFilter === today ? "filled" : "outlined"}
                />
                <Chip
                  label={t("app.yesterday")}
                  clickable
                  onClick={() => setDateFilter(yesterday)}
                  color={dateFilter === yesterday ? "primary" : "default"}
                  variant={dateFilter === yesterday ? "filled" : "outlined"}
                />
              </Stack>

              <Button
                size="small"
                variant={showMoreFilters ? "contained" : "outlined"}
                color="primary"
                startIcon={<SlidersHorizontal size={16} />}
                onClick={() => setShowMoreFilters((prev) => !prev)}
                sx={{ minHeight: 38 }}
              >
                {t("entries.moreFilters")}
              </Button>
            </Box>

            <Collapse in={showMoreFilters}>
              <Stack spacing={2} sx={{ pt: 0.5 }}>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                    gap: 1.5,
                  }}
                >
                  <Autocomplete
                    options={suppliers}
                    value={selectedSupplierOption}
                    getOptionLabel={(option) => option.name}
                    isOptionEqualToValue={(option, val) => option.id === val.id}
                    onChange={(_e, val) => setSupplierFilter(val?.id ?? "")}
                    noOptionsText={t("app.noResults")}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={t("entries.filterSupplier")}
                        placeholder={t("entries.allSuppliers")}
                      />
                    )}
                  />

                  <TextField
                    type="date"
                    label={t("entries.filterDate")}
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    slotProps={{
                      inputLabel: { shrink: true },
                    }}
                  />
                </Box>

                {/* Session & Milk Type Filter Chips */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 1.5,
                    justifyContent: "space-between",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={0.75}
                    useFlexGap
                    sx={{ flexWrap: "wrap", alignItems: "center" }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontWeight: 700, mr: 0.5 }}
                    >
                      {t("entries.filterSession")}:
                    </Typography>
                    {(["ALL", "MORNING", "EVENING"] as const).map((sessionOpt) => (
                      <Chip
                        key={sessionOpt}
                        label={
                          sessionOpt === "ALL"
                            ? t("app.all")
                            : sessionOpt === "MORNING"
                              ? t("milk.morning")
                              : t("milk.evening")
                        }
                        clickable
                        onClick={() => setSessionFilter(sessionOpt)}
                        color={sessionFilter === sessionOpt ? "primary" : "default"}
                        variant={sessionFilter === sessionOpt ? "filled" : "outlined"}
                      />
                    ))}
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={0.75}
                    useFlexGap
                    sx={{ flexWrap: "wrap", alignItems: "center" }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ fontWeight: 700, mr: 0.5 }}
                    >
                      {t("entries.filterMilkType")}:
                    </Typography>
                    {(["ALL", "COW", "BUFFALO"] as const).map((typeOpt) => (
                      <Chip
                        key={typeOpt}
                        label={
                          typeOpt === "ALL"
                            ? t("app.all")
                            : typeOpt === "COW"
                              ? t("milk.cow")
                              : t("milk.buffalo")
                        }
                        clickable
                        onClick={() => setMilkTypeFilter(typeOpt)}
                        color={milkTypeFilter === typeOpt ? "primary" : "default"}
                        variant={milkTypeFilter === typeOpt ? "filled" : "outlined"}
                      />
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </Collapse>

            {hasActiveFilters && (
              <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                <Button
                  size="small"
                  variant="text"
                  startIcon={<RotateCcw size={16} />}
                  onClick={clearAllFilters}
                >
                  {t("app.clearFilters")}
                </Button>
              </Box>
            )}
          </Stack>
        </Card>
      )}

      {groupedEntries.length === 0 ? (
        <EmptyState
          icon={<ClipboardList size={30} />}
          title={t("entries.noEntriesTitle")}
          description={
            entries.length === 0
              ? t("entries.noEntriesDesc")
              : t("entries.noFilteredEntriesDesc")
          }
          actionLabel={
            entries.length === 0
              ? t("dashboard.addMilkEntry")
              : hasActiveFilters
                ? t("app.clearFilters")
                : undefined
          }
          onAction={
            entries.length === 0
              ? () => router.push("/entries/new")
              : hasActiveFilters
                ? clearAllFilters
                : undefined
          }
        />
      ) : (
        <Stack spacing={3}>
          {groupedEntries.map((group) => (
            <Box key={group.date}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                  mb: 1.25,
                  px: 0.5,
                  flexWrap: "wrap",
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 800, color: "#064E3B" }}
                >
                  {formatDateGroupLabel(group.date, language)}
                </Typography>
                <Chip
                  size="small"
                  label={`${t("entries.dayTotal")}: ${formatQuantity(group.totalGrams, language)}`}
                  sx={{
                    bgcolor: "#ECFDF5",
                    color: "#065F46",
                    fontWeight: 700,
                    border: "1px solid #A7F3D0",
                  }}
                />
              </Box>

              <Stack spacing={1.5}>
                {group.entries.map((entry) => (
                  <MilkEntryCard
                    key={entry.id}
                    entry={entry}
                    supplierName={
                      supplierMap[entry.supplierId] ?? t("entries.unknownSupplier")
                    }
                    onEdit={setEditingEntry}
                    onDelete={setDeletingEntry}
                  />
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      )}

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
                name:
                  supplierMap[deletingEntry.supplierId] ??
                  t("entries.unknownSupplier"),
                date: formatDisplayDate(deletingEntry.date, language),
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
