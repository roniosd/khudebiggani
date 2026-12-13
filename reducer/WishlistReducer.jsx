"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  count: 0,
};

export const wishReducer = createSlice({
  name: "wishStore",
  initialState,

  reducers: {
    addIntoWish: (state, action) => {
      const payload = action.payload;
      const products = Array.isArray(state.products) ? state.products : [];
      state.products = products;

      const index = products.findIndex(
        (item) => payload.productId === item.productId,
      );

      // Remove if already exists
      if (index >= 0) {
        state.products = state.products.filter(
          (item) => item.productId !== payload.productId,
        );

        state.count = state.products.length;

        return;
      }

      // Add if not exists
      state.products.push(payload);

      state.count = state.products.length;
    },

    removeFormWish: (state, action) => {
      const { productId } = action.payload;

      state.products = state.products.filter(
        (item) => item.productId !== productId,
      );

      state.count = state.products.length;
    },

    clearWish: (state) => {
      state.products = [];
      state.count = 0;
    },
  },
});



export const { addIntoWish, removeFormWish, clearWish } =
  wishReducer.actions;

export default wishReducer.reducer;
