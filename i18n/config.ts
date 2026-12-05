import type { Language } from "@/types";

export const DEFAULT_LANGUAGE: Language = "pa";

export const SUPPORTED_LANGUAGES: readonly {
  code: Language;
  label: string;
}[] = [
  { code: "pa", label: "ਪੰਜਾਬੀ" },
  { code: "en", label: "English" },
] as const;
