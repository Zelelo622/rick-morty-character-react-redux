import { configureStore } from "@reduxjs/toolkit";
import { characterApi } from "../api/characterApi";
import favoritesReducer from "../features/favoritesSlice";

export const store = configureStore({
  reducer: {
    [characterApi.reducerPath]: characterApi.reducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(characterApi.middleware),
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
