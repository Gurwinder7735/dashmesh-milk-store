import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MilkEntry, MilkSession, MilkType } from "@/types";
import { generateId } from "@/lib/id";

export interface MilkEntriesState {
  items: MilkEntry[];
}

export interface AddMilkEntryPayload {
  supplierId: string;
  date: string;
  session: MilkSession;
  milkType: MilkType;
  quantityGrams: number;
  fat: number;
}

export interface UpdateMilkEntryPayload extends AddMilkEntryPayload {
  id: string;
}

const initialState: MilkEntriesState = {
  items: [],
};

const milkEntrySlice = createSlice({
  name: "milkEntries",
  initialState,
  reducers: {
    addMilkEntry(state, action: PayloadAction<AddMilkEntryPayload>) {
      const now = new Date().toISOString();
      state.items.unshift({
        id: generateId(),
        supplierId: action.payload.supplierId,
        date: action.payload.date,
        session: action.payload.session,
        milkType: action.payload.milkType,
        quantityGrams: Math.round(action.payload.quantityGrams),
        fat: Number(action.payload.fat),
        createdAt: now,
        updatedAt: now,
      });
    },
    updateMilkEntry(state, action: PayloadAction<UpdateMilkEntryPayload>) {
      const existing = state.items.find((entry) => entry.id === action.payload.id);
      if (!existing) return;

      existing.supplierId = action.payload.supplierId;
      existing.date = action.payload.date;
      existing.session = action.payload.session;
      existing.milkType = action.payload.milkType;
      existing.quantityGrams = Math.round(action.payload.quantityGrams);
      existing.fat = Number(action.payload.fat);
      existing.updatedAt = new Date().toISOString();
    },
    deleteMilkEntry(state, action: PayloadAction<string>) {
      state.items = state.items.filter((entry) => entry.id !== action.payload);
    },
  },
});

export const { addMilkEntry, updateMilkEntry, deleteMilkEntry } = milkEntrySlice.actions;
export default milkEntrySlice.reducer;
