import dayjs from "dayjs";
import "dayjs/locale/pa-in";
import type { Language } from "@/types";
import { translate } from "@/i18n";

function getDayjsLocale(language: Language): string {
  return language === "pa" ? "pa-in" : "en";
}

export function getTodayDateString(): string {
  return dayjs().format("YYYY-MM-DD");
}

export function getYesterdayDateString(): string {
  return dayjs().subtract(1, "day").format("YYYY-MM-DD");
}

export function formatDisplayDate(dateStr: string, language: Language): string {
  const parsed = dayjs(dateStr);
  if (!parsed.isValid()) return dateStr;
  return parsed.locale(getDayjsLocale(language)).format("D MMMM YYYY");
}

export function formatFullDisplayDate(dateStr: string, language: Language): string {
  const parsed = dayjs(dateStr);
  if (!parsed.isValid()) return dateStr;
  return parsed.locale(getDayjsLocale(language)).format("dddd, D MMMM YYYY");
}

export function formatDateGroupLabel(dateStr: string, language: Language): string {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  if (dateStr === today) {
    return `${translate(language, "app.today")} • ${formatDisplayDate(dateStr, language)}`;
  }
  if (dateStr === yesterday) {
    return `${translate(language, "app.yesterday")} • ${formatDisplayDate(dateStr, language)}`;
  }
  return formatFullDisplayDate(dateStr, language);
}

export function getTimeGreetingKey(): "greetings.morning" | "greetings.afternoon" | "greetings.evening" {
  const hour = dayjs().hour();
  if (hour < 12) return "greetings.morning";
  if (hour < 17) return "greetings.afternoon";
  return "greetings.evening";
}
