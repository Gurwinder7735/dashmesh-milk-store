import type { Language } from "@/types";
import { buildBillShareText, type ShareableBillSummary } from "./billing";

export type ShareOutcome = "shared" | "copied" | "whatsapp";

export async function shareBill(
  bill: ShareableBillSummary,
  language: Language,
): Promise<ShareOutcome> {
  const text = buildBillShareText(bill, language);

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: bill.supplierName,
        text,
      });
      return "shared";
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return "shared";
      }
    }
  }

  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return "copied";
    } catch {
      // Fallback to WhatsApp link below
    }
  }

  if (typeof window !== "undefined") {
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/?text=${encoded}`, "_blank", "noopener,noreferrer");
  }
  return "whatsapp";
}
