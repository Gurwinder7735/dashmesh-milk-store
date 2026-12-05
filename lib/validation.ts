import { z } from "zod";
import type { Language } from "@/types";
import { translate } from "@/i18n";

export function createSupplierSchema(language: Language) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, translate(language, "validation.supplierNameRequired"))
      .min(2, translate(language, "validation.supplierNameMin")),
    mobile: z
      .string()
      .trim()
      .refine(
        (val) => val === "" || /^[0-9+\-\s]{7,15}$/.test(val),
        translate(language, "validation.mobileInvalid"),
      ),
    address: z.string().trim(),
    notes: z.string().trim(),
  });
}

export type SupplierFormValues = z.infer<ReturnType<typeof createSupplierSchema>>;

export function createMilkEntrySchema(language: Language) {
  return z
    .object({
      supplierId: z
        .string()
        .trim()
        .min(1, translate(language, "validation.supplierRequired")),
      date: z
        .string()
        .trim()
        .min(1, translate(language, "validation.dateRequired")),
      session: z.enum(["MORNING", "EVENING"]),
      milkType: z.enum(["COW", "BUFFALO"]),
      kg: z
        .string()
        .trim()
        .refine((val) => {
          if (val === "") return true;
          const num = Number(val);
          return Number.isInteger(num) && num >= 0;
        }, translate(language, "validation.kgInvalid")),
      gm: z
        .string()
        .trim()
        .refine((val) => {
          if (val === "") return true;
          const num = Number(val);
          return Number.isInteger(num) && num >= 0 && num <= 999;
        }, translate(language, "validation.gmRange")),
      fat: z
        .string()
        .trim()
        .min(1, translate(language, "validation.fatRequired"))
        .refine((val) => {
          const num = Number(val);
          return Number.isFinite(num) && num > 0;
        }, translate(language, "validation.fatPositive"))
        .refine((val) => {
          const num = Number(val);
          return Number.isFinite(num) && num <= 20;
        }, translate(language, "validation.fatMax")),
    })
    .superRefine((data, ctx) => {
      const kgNum = data.kg === "" ? 0 : Number(data.kg);
      const gmNum = data.gm === "" ? 0 : Number(data.gm);
      if (!Number.isFinite(kgNum) || !Number.isFinite(gmNum)) return;
      if (kgNum * 1000 + gmNum <= 0) {
        ctx.addIssue({
          code: "custom",
          path: ["kg"],
          message: translate(language, "validation.quantityPositive"),
        });
      }
    });
}

export type MilkEntryFormValues = z.infer<ReturnType<typeof createMilkEntrySchema>>;

export function createMilkRatesSchema(language: Language) {
  const rateField = z
    .string()
    .trim()
    .min(1, translate(language, "validation.rateRequired"))
    .refine((val) => {
      const num = Number(val);
      return Number.isFinite(num) && num >= 0;
    }, translate(language, "validation.rateNonNegative"));

  return z.object({
    cowFatRate: rateField,
    buffaloFatRate: rateField,
  });
}

export type MilkRatesFormValues = z.infer<ReturnType<typeof createMilkRatesSchema>>;
