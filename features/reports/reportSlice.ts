import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { GeneratedReport } from "@/types";
import { generateId } from "@/lib/id";

export interface ReportsState {
  items: GeneratedReport[];
}

export type SaveReportPayload = Omit<GeneratedReport, "id" | "createdAt">;

const initialState: ReportsState = {
  items: [],
};

const reportSlice = createSlice({
  name: "reports",
  initialState,
  reducers: {
    saveReport: {
      reducer(
        state,
        action: PayloadAction<SaveReportPayload & { id: string; createdAt: string }>,
      ) {
        state.items.unshift({
          ...action.payload,
        });
      },
      prepare(payload: SaveReportPayload) {
        return {
          payload: {
            ...payload,
            id: generateId(),
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    deleteReport(state, action: PayloadAction<string>) {
      state.items = state.items.filter((report) => report.id !== action.payload);
    },
  },
});

export const { saveReport, deleteReport } = reportSlice.actions;
export default reportSlice.reducer;
