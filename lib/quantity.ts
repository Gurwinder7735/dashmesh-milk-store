import type { Language, QuantityBreakdown } from "@/types";
import { translate } from "@/i18n";

export const GRAMS_PER_KG = 1000;

export function toTotalGrams(kg: number, gm: number): number {
  const safeKg = Number.isFinite(kg) && kg >= 0 ? Math.floor(kg) : 0;
  const safeGm = Number.isFinite(gm) && gm >= 0 ? Math.floor(gm) : 0;
  return safeKg * GRAMS_PER_KG + safeGm;
}

export function fromTotalGrams(totalGrams: number): QuantityBreakdown {
  const safeTotal = Number.isFinite(totalGrams) && totalGrams > 0 ? Math.round(totalGrams) : 0;
  const kg = Math.floor(safeTotal / GRAMS_PER_KG);
  const gm = safeTotal % GRAMS_PER_KG;
  return {
    kg,
    gm,
    totalGrams: safeTotal,
  };
}

export function formatQuantity(totalGrams: number, language: Language): string {
  const { kg, gm } = fromTotalGrams(totalGrams);
  const kgUnit = translate(language, "milk.kgShort");
  const gmUnit = translate(language, "milk.gmShort");

  if (kg === 0 && gm === 0) {
    return `0 ${kgUnit}`;
  }
  if (gm === 0) {
    return `${kg} ${kgUnit}`;
  }
  if (kg === 0) {
    return `${gm} ${gmUnit}`;
  }
  return `${kg} ${kgUnit} ${gm} ${gmUnit}`;
}

export function formatQuantityFull(kg: number, gm: number, language: Language): string {
  const kgUnit = translate(language, "milk.kg");
  const gmUnit = translate(language, "milk.gm");
  return `${kg} ${kgUnit} ${gm} ${gmUnit}`;
}
