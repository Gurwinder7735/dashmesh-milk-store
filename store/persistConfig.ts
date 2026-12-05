import type { WebStorage } from "redux-persist";
import autoMergeLevel2 from "redux-persist/lib/stateReconciler/autoMergeLevel2";
import { PERSIST_STORAGE_KEY } from "@/config/app";

function getWindowStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export const persistStorage: WebStorage = {
  getItem(key) {
    const storage = getWindowStorage();
    if (!storage) return Promise.resolve(null);
    try {
      return Promise.resolve(storage.getItem(key));
    } catch {
      return Promise.resolve(null);
    }
  },
  setItem(key, value) {
    const storage = getWindowStorage();
    if (!storage) return Promise.resolve();
    try {
      storage.setItem(key, value);
    } catch {
      // Ignore storage quota/security errors gracefully
    }
    return Promise.resolve();
  },
  removeItem(key) {
    const storage = getWindowStorage();
    if (!storage) return Promise.resolve();
    try {
      storage.removeItem(key);
    } catch {
      // Ignore storage errors gracefully
    }
    return Promise.resolve();
  },
};

export const persistWhitelist = [
  "suppliers",
  "milkEntries",
  "settings",
  "reports",
] as const;

export const persistConfigBase = {
  key: PERSIST_STORAGE_KEY,
  storage: persistStorage,
  whitelist: [...persistWhitelist],
  stateReconciler: autoMergeLevel2,
  throttle: 0,
};
