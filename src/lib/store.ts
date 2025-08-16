// src/lib/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { postsApi } from "./services/postsApi";

export const makeStore = () =>
  configureStore({
    reducer: {
      // هنا بنربط API Slice اللي هنجهزه كمان شوية
      [postsApi.reducerPath]: postsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(postsApi.middleware),
    devTools: process.env.NODE_ENV !== "production",
  });

// أنواع مفيدة للـ TypeScript
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
