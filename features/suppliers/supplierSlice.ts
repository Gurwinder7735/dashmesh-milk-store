import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Supplier } from "@/types";
import { generateId } from "@/lib/id";

export interface SuppliersState {
  items: Supplier[];
}

export interface AddSupplierPayload {
  name: string;
  mobile?: string;
  address?: string;
  notes?: string;
}

export interface UpdateSupplierPayload {
  id: string;
  name: string;
  mobile?: string;
  address?: string;
  notes?: string;
}

const initialState: SuppliersState = {
  items: [],
};

const supplierSlice = createSlice({
  name: "suppliers",
  initialState,
  reducers: {
    addSupplier: {
      reducer(
        state,
        action: PayloadAction<AddSupplierPayload & { id: string; now: string }>,
      ) {
        state.items.unshift({
          id: action.payload.id,
          name: action.payload.name.trim(),
          mobile: action.payload.mobile?.trim() || undefined,
          address: action.payload.address?.trim() || undefined,
          notes: action.payload.notes?.trim() || undefined,
          createdAt: action.payload.now,
          updatedAt: action.payload.now,
        });
      },
      prepare(payload: AddSupplierPayload) {
        return {
          payload: {
            ...payload,
            id: generateId(),
            now: new Date().toISOString(),
          },
        };
      },
    },
    updateSupplier(state, action: PayloadAction<UpdateSupplierPayload>) {
      const existing = state.items.find((s) => s.id === action.payload.id);
      if (!existing) return;

      existing.name = action.payload.name.trim();
      existing.mobile = action.payload.mobile?.trim() || undefined;
      existing.address = action.payload.address?.trim() || undefined;
      existing.notes = action.payload.notes?.trim() || undefined;
      existing.updatedAt = new Date().toISOString();
    },
    deleteSupplier(state, action: PayloadAction<string>) {
      state.items = state.items.filter((s) => s.id !== action.payload);
    },
  },
});

export const { addSupplier, updateSupplier, deleteSupplier } = supplierSlice.actions;
export default supplierSlice.reducer;
