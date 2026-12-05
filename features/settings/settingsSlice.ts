import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Language, MilkRates, SettingsState } from "@/types";
import { DEFAULT_LANGUAGE } from "@/i18n/config";

export const DEFAULT_MILK_RATES: MilkRates = {
  cowFatRate: 8.5,
  buffaloFatRate: 10,
};

const initialState: SettingsState = {
  language: DEFAULT_LANGUAGE,
  rates: DEFAULT_MILK_RATES,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
    },
    setMilkRates(state, action: PayloadAction<MilkRates>) {
      state.rates = {
        cowFatRate: Number(action.payload.cowFatRate),
        buffaloFatRate: Number(action.payload.buffaloFatRate),
      };
    },
  },
});

export const { setLanguage, setMilkRates } = settingsSlice.actions;
export default settingsSlice.reducer;
