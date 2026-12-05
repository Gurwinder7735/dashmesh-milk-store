import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "./index";
import {
  calculateDashboardSummary,
  calculateSupplierSummary,
  sortEntriesLatestFirst,
} from "@/lib/calculations";
import { DEFAULT_MILK_RATES } from "@/features/settings/settingsSlice";
import { getTodayDateString } from "@/lib/date";

export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;

export const selectLanguage = (state: RootState) => state.settings.language;

export const selectMilkRates = (state: RootState) =>
  state.settings.rates ?? DEFAULT_MILK_RATES;

export const selectReports = (state: RootState) => state.reports?.items ?? [];

export const selectReportsBySupplierId = (supplierId: string) =>
  createSelector([selectReports], (reports) =>
    reports.filter((report) => report.supplierId === supplierId),
  );

export const selectReportById = (reportId: string) =>
  createSelector([selectReports], (reports) =>
    reports.find((report) => report.id === reportId),
  );

export const selectSuppliers = (state: RootState) => state.suppliers.items;

export const selectMilkEntries = (state: RootState) => state.milkEntries.items;

export const selectSupplierMap = createSelector([selectSuppliers], (suppliers) => {
  const map: Record<string, string> = {};
  for (const supplier of suppliers) {
    map[supplier.id] = supplier.name;
  }
  return map;
});

export const selectSupplierById = (supplierId: string) =>
  createSelector([selectSuppliers], (suppliers) =>
    suppliers.find((s) => s.id === supplierId),
  );

export const selectSortedMilkEntries = createSelector([selectMilkEntries], (entries) =>
  sortEntriesLatestFirst(entries),
);

export const selectRecentMilkEntries = (limit = 5) =>
  createSelector([selectSortedMilkEntries], (entries) => entries.slice(0, limit));

export const selectDashboardSummary = createSelector(
  [selectSuppliers, selectMilkEntries],
  (suppliers, entries) =>
    calculateDashboardSummary(suppliers, entries, getTodayDateString()),
);

export const selectSupplierSummary = (supplierId: string) =>
  createSelector([selectMilkEntries], (entries) =>
    calculateSupplierSummary(entries, supplierId),
  );

export const selectSupplierEntries = (supplierId: string) =>
  createSelector([selectSortedMilkEntries], (entries) =>
    entries.filter((entry) => entry.supplierId === supplierId),
  );

export const selectEntryCountBySupplierId = createSelector(
  [selectMilkEntries],
  (entries) => {
    const counts: Record<string, number> = {};
    for (const entry of entries) {
      counts[entry.supplierId] = (counts[entry.supplierId] ?? 0) + 1;
    }
    return counts;
  },
);
