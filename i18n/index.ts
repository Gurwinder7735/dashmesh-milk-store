"use client";

import { useCallback } from "react";
import en from "./translations/en.json";
import pa from "./translations/pa.json";
import type { Language, MilkSession, MilkType } from "@/types";
import { useAppSelector } from "@/store/hooks";
import { selectLanguage } from "@/store/selectors";

export type TranslationDictionary = typeof en;

const translations: Record<Language, TranslationDictionary> = {
  pa,
  en,
};

type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

export type TranslationKey = NestedKeyOf<TranslationDictionary>;

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

export function translate(
  language: Language,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  const dict = translations[language] ?? translations.pa;
  let text = getNestedValue(dict as unknown as Record<string, unknown>, key);

  if (params) {
    for (const [paramKey, value] of Object.entries(params)) {
      text = text.replaceAll(`{${paramKey}}`, String(value));
    }
  }
  return text;
}

export function useTranslation() {
  const language = useAppSelector(selectLanguage);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) =>
      translate(language, key, params),
    [language],
  );

  const getSessionLabel = useCallback(
    (session: MilkSession) =>
      translate(language, session === "MORNING" ? "milk.morning" : "milk.evening"),
    [language],
  );

  const getMilkTypeLabel = useCallback(
    (milkType: MilkType) =>
      translate(language, milkType === "COW" ? "milk.cow" : "milk.buffalo"),
    [language],
  );

  return {
    t,
    language,
    getSessionLabel,
    getMilkTypeLabel,
  };
}
