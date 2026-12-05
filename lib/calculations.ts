import type {
  DashboardSummary,
  MilkEntry,
  MilkSession,
  MilkType,
  Supplier,
  SupplierSummary,
} from "@/types";

export function calculateDashboardSummary(
  suppliers: Supplier[],
  entries: MilkEntry[],
  todayDate: string,
): DashboardSummary {
  let todayTotalGrams = 0;
  let todayMorningGrams = 0;
  let todayEveningGrams = 0;

  for (const entry of entries) {
    if (entry.date === todayDate) {
      todayTotalGrams += entry.quantityGrams;
      if (entry.session === "MORNING") {
        todayMorningGrams += entry.quantityGrams;
      } else if (entry.session === "EVENING") {
        todayEveningGrams += entry.quantityGrams;
      }
    }
  }

  return {
    totalSuppliers: suppliers.length,
    todayTotalGrams,
    todayMorningGrams,
    todayEveningGrams,
  };
}

export function calculateSupplierSummary(
  entries: MilkEntry[],
  supplierId: string,
): SupplierSummary {
  let totalGrams = 0;
  let morningGrams = 0;
  let eveningGrams = 0;
  let cowGrams = 0;
  let buffaloGrams = 0;
  let entryCount = 0;

  for (const entry of entries) {
    if (entry.supplierId !== supplierId) continue;
    entryCount += 1;
    totalGrams += entry.quantityGrams;

    if (entry.session === "MORNING") {
      morningGrams += entry.quantityGrams;
    } else if (entry.session === "EVENING") {
      eveningGrams += entry.quantityGrams;
    }

    if (entry.milkType === "COW") {
      cowGrams += entry.quantityGrams;
    } else if (entry.milkType === "BUFFALO") {
      buffaloGrams += entry.quantityGrams;
    }
  }

  return {
    totalGrams,
    morningGrams,
    eveningGrams,
    cowGrams,
    buffaloGrams,
    entryCount,
  };
}

export function sortEntriesLatestFirst(entries: MilkEntry[]): MilkEntry[] {
  return [...entries].sort((a, b) => {
    if (a.date !== b.date) {
      return b.date.localeCompare(a.date);
    }
    if (a.session !== b.session) {
      // Evening comes after Morning on the same day, so show Evening above Morning when sorting latest
      return a.session === "EVENING" ? -1 : 1;
    }
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export interface EntryFilterOptions {
  searchQuery?: string;
  date?: string;
  supplierId?: string;
  session?: MilkSession | "ALL";
  milkType?: MilkType | "ALL";
}

export function filterAndSortEntries(
  entries: MilkEntry[],
  supplierNameById: Record<string, string>,
  filters: EntryFilterOptions,
): MilkEntry[] {
  const query = filters.searchQuery?.trim().toLowerCase() ?? "";

  const filtered = entries.filter((entry) => {
    if (filters.date && entry.date !== filters.date) {
      return false;
    }
    if (filters.supplierId && entry.supplierId !== filters.supplierId) {
      return false;
    }
    if (filters.session && filters.session !== "ALL" && entry.session !== filters.session) {
      return false;
    }
    if (filters.milkType && filters.milkType !== "ALL" && entry.milkType !== filters.milkType) {
      return false;
    }
    if (query) {
      const supplierName = (supplierNameById[entry.supplierId] ?? "").toLowerCase();
      if (!supplierName.includes(query)) {
        return false;
      }
    }
    return true;
  });

  return sortEntriesLatestFirst(filtered);
}

export interface GroupedEntries {
  date: string;
  totalGrams: number;
  entries: MilkEntry[];
}

export function groupEntriesByDate(sortedEntries: MilkEntry[]): GroupedEntries[] {
  const groups = new Map<string, GroupedEntries>();

  for (const entry of sortedEntries) {
    const existing = groups.get(entry.date);
    if (existing) {
      existing.entries.push(entry);
      existing.totalGrams += entry.quantityGrams;
    } else {
      groups.set(entry.date, {
        date: entry.date,
        totalGrams: entry.quantityGrams,
        entries: [entry],
      });
    }
  }

  return Array.from(groups.values());
}
