import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { REQUIRE_PIN } from "@/config/app";
import type { AuthState } from "@/types";

const initialState: AuthState = {
  isAuthenticated: !REQUIRE_PIN,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthenticated(state, action: PayloadAction<boolean>) {
      state.isAuthenticated = action.payload;
    },
    logout(state) {
      state.isAuthenticated = false;
    },
  },
});

export const { setAuthenticated, logout } = authSlice.actions;
export default authSlice.reducer;
