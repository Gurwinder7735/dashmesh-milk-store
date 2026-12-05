import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from "redux-persist";
import authReducer from "@/features/auth/authSlice";
import supplierReducer from "@/features/suppliers/supplierSlice";
import milkEntryReducer from "@/features/milkEntries/milkEntrySlice";
import settingsReducer from "@/features/settings/settingsSlice";
import reportReducer from "@/features/reports/reportSlice";
import { persistConfigBase } from "./persistConfig";

const rootReducer = combineReducers({
  auth: authReducer,
  suppliers: supplierReducer,
  milkEntries: milkEntryReducer,
  settings: settingsReducer,
  reports: reportReducer,
});

export type RootReducerState = ReturnType<typeof rootReducer>;

const persistedReducer = persistReducer<RootReducerState>(
  persistConfigBase,
  rootReducer,
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
