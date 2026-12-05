import dayjs from "dayjs";
import type { GeneratedReportLine, Language, MilkEntry, MilkRates } from "@/types";
import { translate } from "@/i18n";
import { formatDisplayDate } from "@/lib/date";
import { formatQuantity } from "@/lib/quantity";

export type TenDayCycle =
  | "CYCLE_1"
  | "CYCLE_2"
  | "CYCLE_3"
  | "FULL_MONTH"
  | "LAST_10_DAYS"
  | "CUSTOM";

export interface DateRange {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
}

export interface BillEntryLine {
  entry: MilkEntry;
  fatRate: number;
  ratePerKg: number;
  amount: number;
}

export interface SupplierBillReport {
  startDate: string;
  endDate: string;
  rates: MilkRates;
  items: BillEntryLine[];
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
}

export function getTenDayCycleRange(
  cycle: Exclude<TenDayCycle, "CUSTOM">,
  yearMonth: string, // YYYY-MM
): DateRange {
  if (cycle === "LAST_10_DAYS") {
    const today = dayjs();
    return {
      startDate: today.subtract(9, "day").format("YYYY-MM-DD"),
      endDate: today.format("YYYY-MM-DD"),
    };
  }

  const base = dayjs(`${yearMonth}-01`);
  const safeBase = base.isValid() ? base : dayjs().startOf("month");

  if (cycle === "CYCLE_1") {
    return {
      startDate: safeBase.date(1).format("YYYY-MM-DD"),
      endDate: safeBase.date(10).format("YYYY-MM-DD"),
    };
  }

  if (cycle === "CYCLE_2") {
    return {
      startDate: safeBase.date(11).format("YYYY-MM-DD"),
      endDate: safeBase.date(20).format("YYYY-MM-DD"),
    };
  }

  if (cycle === "FULL_MONTH") {
    return {
      startDate: safeBase.startOf("month").format("YYYY-MM-DD"),
      endDate: safeBase.endOf("month").format("YYYY-MM-DD"),
    };
  }

  return {
    startDate: safeBase.date(21).format("YYYY-MM-DD"),
    endDate: safeBase.endOf("month").format("YYYY-MM-DD"),
  };
}

export function getDefaultTenDayCycle(): {
  cycle: Exclude<TenDayCycle, "CUSTOM" | "LAST_10_DAYS">;
  yearMonth: string;
} {
  const now = dayjs();
  const day = now.date();
  const yearMonth = now.format("YYYY-MM");
  if (day <= 10) return { cycle: "CYCLE_1", yearMonth };
  if (day <= 20) return { cycle: "CYCLE_2", yearMonth };
  return { cycle: "CYCLE_3", yearMonth };
}

export function calculateEntryBilling(
  entry: MilkEntry,
  rates: MilkRates,
): BillEntryLine {
  const fatRate =
    entry.milkType === "COW" ? rates.cowFatRate : rates.buffaloFatRate;
  const quantityKg = entry.quantityGrams / 1000;
  const ratePerKg = Number((entry.fat * fatRate).toFixed(2));
  const amount = Number((quantityKg * entry.fat * fatRate).toFixed(2));

  return {
    entry,
    fatRate,
    ratePerKg,
    amount,
  };
}

export function calculateSupplierBillReport(
  entries: MilkEntry[],
  supplierId: string,
  startDate: string,
  endDate: string,
  rates: MilkRates,
): SupplierBillReport {
  const filtered = entries
    .filter(
      (e) =>
        e.supplierId === supplierId &&
        (!startDate || e.date >= startDate) &&
        (!endDate || e.date <= endDate),
    )
    .sort((a, b) => {
      if (a.date !== b.date) {
        return a.date.localeCompare(b.date);
      }
      if (a.session !== b.session) {
        return a.session === "MORNING" ? -1 : 1;
      }
      return a.createdAt.localeCompare(b.createdAt);
    });

  let totalGrams = 0;
  let cowGrams = 0;
  let buffaloGrams = 0;
  let morningGrams = 0;
  let eveningGrams = 0;
  let cowAmount = 0;
  let buffaloAmount = 0;
  let weightedFatSum = 0;

  const items: BillEntryLine[] = filtered.map((entry) => {
    const line = calculateEntryBilling(entry, rates);

    totalGrams += entry.quantityGrams;
    weightedFatSum += entry.quantityGrams * entry.fat;

    if (entry.session === "MORNING") {
      morningGrams += entry.quantityGrams;
    } else {
      eveningGrams += entry.quantityGrams;
    }

    if (entry.milkType === "COW") {
      cowGrams += entry.quantityGrams;
      cowAmount += line.amount;
    } else {
      buffaloGrams += entry.quantityGrams;
      buffaloAmount += line.amount;
    }

    return line;
  });

  const roundedCowAmount = Number(cowAmount.toFixed(2));
  const roundedBuffaloAmount = Number(buffaloAmount.toFixed(2));
  const totalAmount = Number((roundedCowAmount + roundedBuffaloAmount).toFixed(2));
  const weightedAvgFat =
    totalGrams > 0 ? Number((weightedFatSum / totalGrams).toFixed(2)) : 0;

  return {
    startDate,
    endDate,
    rates,
    items,
    entryCount: items.length,
    totalGrams,
    cowGrams,
    buffaloGrams,
    morningGrams,
    eveningGrams,
    cowAmount: roundedCowAmount,
    buffaloAmount: roundedBuffaloAmount,
    totalAmount,
    weightedAvgFat,
  };
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(amount: number): string {
  return inrFormatter.format(Number.isFinite(amount) ? amount : 0);
}

export interface ShareableBillSummary {
  supplierName: string;
  startDate: string;
  endDate: string;
  rates: MilkRates;
  totalGrams: number;
  cowGrams: number;
  cowAmount: number;
  buffaloGrams: number;
  buffaloAmount: number;
  totalAmount: number;
  entryCount: number;
  weightedAvgFat?: number;
  items: GeneratedReportLine[];
}

export function buildBillShareText(
  bill: ShareableBillSummary,
  language: Language,
): string {
  const storeName = translate(language, "app.name");
  const header = translate(language, "reports.billStatement");
  const periodLabel = translate(language, "reports.period");
  const appliedRatesLabel = translate(language, "reports.appliedRates");
  const cowRateLabel = translate(language, "reports.cowRateShort");
  const buffaloRateLabel = translate(language, "reports.buffaloRateShort");
  const perFatLabel = translate(language, "reports.perFat");
  const entriesTitle = translate(language, "reports.entriesBreakdown");
  const fatLabel = translate(language, "milk.fat");
  const totalMilkLabel = translate(language, "suppliers.totalMilk");
  const totalPayableLabel = translate(language, "reports.totalPayable");
  const cowLabel = translate(language, "suppliers.cowTotal");
  const buffaloLabel = translate(language, "suppliers.buffaloTotal");
  const kgUnit = translate(language, "milk.kgShort");

  const lines = [
    `*${storeName}*`,
    header,
    `${bill.supplierName}`,
    `${periodLabel}: ${formatDisplayDate(bill.startDate, language)} – ${formatDisplayDate(bill.endDate, language)}`,
    `${appliedRatesLabel}: ${cowRateLabel} ${formatCurrency(bill.rates.cowFatRate)} ${perFatLabel} | ${buffaloRateLabel} ${formatCurrency(bill.rates.buffaloFatRate)} ${perFatLabel}`,
    `----------------`,
  ];

  if (bill.items.length > 0) {
    lines.push(`*${entriesTitle}:*`);
    bill.items.forEach((item, index) => {
      const sessionLabel = translate(
        language,
        item.session === "MORNING" ? "milk.morning" : "milk.evening",
      );
      const milkTypeLabel = translate(
        language,
        item.milkType === "COW" ? "milk.cow" : "milk.buffalo",
      );
      lines.push(
        `${index + 1}. ${formatDisplayDate(item.date, language)} • ${sessionLabel} • ${milkTypeLabel}`,
      );
      lines.push(
        `   ${formatQuantity(item.quantityGrams, language)} | ${fatLabel}: ${item.fat}% | ${formatCurrency(item.ratePerKg)}/${kgUnit} = *${formatCurrency(item.amount)}*`,
      );
    });
    lines.push(`----------------`);
  }

  lines.push(
    `${totalMilkLabel}: ${formatQuantity(bill.totalGrams, language)} (${bill.entryCount})`,
  );

  if (bill.cowGrams > 0) {
    lines.push(
      `${cowLabel}: ${formatQuantity(bill.cowGrams, language)} = ${formatCurrency(bill.cowAmount)}`,
    );
  }
  if (bill.buffaloGrams > 0) {
    lines.push(
      `${buffaloLabel}: ${formatQuantity(bill.buffaloGrams, language)} = ${formatCurrency(bill.buffaloAmount)}`,
    );
  }

  lines.push(`----------------`);
  lines.push(`*${totalPayableLabel}: ${formatCurrency(bill.totalAmount)}*`);

  return lines.join("\n");
}
