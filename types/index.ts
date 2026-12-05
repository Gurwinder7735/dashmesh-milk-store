export type Language = "pa" | "en";

export type MilkSession = "MORNING" | "EVENING";

export type MilkType = "COW" | "BUFFALO";

export interface Supplier {
  id: string;
  name: string;
  mobile?: string;
  address?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MilkEntry {
  id: string;
  supplierId: string;
  date: string; // YYYY-MM-DD
  session: MilkSession;
  milkType: MilkType;
  quantityGrams: number;
  fat: number;
  createdAt: string;
  updatedAt: string;
}

export interface MilkRates {
  cowFatRate: number; // INR per 1% fat per KG
  buffaloFatRate: number; // INR per 1% fat per KG
}

export interface GeneratedReportLine {
  id: string;
  date: string;
  session: MilkSession;
  milkType: MilkType;
  quantityGrams: number;
  fat: number;
  ratePerKg: number;
  amount: number;
}

export interface GeneratedReport {
  id: string;
  supplierId: string;
  supplierName: string;
  supplierMobile?: string;
  supplierAddress?: string;
  startDate: string;
  endDate: string;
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
  createdAt: string;
}

export interface SettingsState {
  language: Language;
  rates: MilkRates;
}

export interface AuthState {
  isAuthenticated: boolean;
}

export interface QuantityBreakdown {
  kg: number;
  gm: number;
  totalGrams: number;
}

export interface SupplierSummary {
  totalGrams: number;
  morningGrams: number;
  eveningGrams: number;
  cowGrams: number;
  buffaloGrams: number;
  entryCount: number;
}

export interface DashboardSummary {
  totalSuppliers: number;
  todayTotalGrams: number;
  todayMorningGrams: number;
  todayEveningGrams: number;
}
