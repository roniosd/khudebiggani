"use client";
import authReducer from "@/reducer/AuthReducer";
import cartReducer from "@/reducer/CartReducer";
import wishReducer from "@/reducer/WishlistReducer";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import localStorage from "redux-persist/es/storage";

const rootReducer = combineReducers({
  authStore: authReducer,
  cartStore: cartReducer,
  wishStore: wishReducer,
});

const persistConfig = {
  key: "root",
  storage: localStorage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

// Only create persistor in browser
export const persistor =
  typeof window !== "undefined" ? persistStore(store) : null;
