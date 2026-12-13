"use client";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  count: 0,
};

export const cartReducer = createSlice({
  name: "cartStore",
  initialState,
  reducers: {
    addIntoCart: (state, action) => {
      const payload = action.payload;
      const products = Array.isArray(state.products) ? state.products : [];
      state.products = products;
      const index = products.findIndex(
        (item) => payload.productId === item.productId,
      );
      if (index >= 0) {
        return;
      }
      if (index < 0) {
        products.push(payload);
        state.count = state.products.reduce((sum, p) => sum + p.qty, 0);
      }
    },
    increaseQty: (state, action) => {
      const { productId } = action.payload;

      const item = state.products.find((p) => p.productId === productId);

      if (item) {
        item.qty += 1;
        state.count += 1;
      }
    },
    insertAll: (state, action) => {
      const { items } = action.payload;

      const mappedItems = items.map(
        ({
          quantity,
          price,
          productName,
          productId,
          confirm,
          coverPrice,
          cover,
        }) => ({
          productId,
          nameInBangla: productName,
          cover,
          salePrice: price,
          discount: 0,
          coverPrice,
          qty: quantity,
          confirm,
        }),
      );

      const productMap = new Map();

      [...state.products, ...mappedItems].forEach((item) => {
        productMap.set(item.productId, item);
      });

      state.products = Array.from(productMap.values());
      state.count = state.products.reduce((sum, p) => sum + p.qty, 0);
    },
    decreaseQty: (state, action) => {
      const { productId } = action.payload;

      const item = state.products.find((p) => p.productId === productId);

      if (item && item.qty > 1) {
        item.qty -= 1;
        state.count -= 1;
      }
    },
    removeFormCart: (state, action) => {
      const { productId } = action.payload;
      state.products = state.products.filter(
        (item) => !(item.productId === productId),
      );
      state.count = state.products.reduce((sum, p) => sum + p.qty, 0);
    },
    selectCart: (state, action) => {
      const { productsIds } = action.payload;

      state.products.forEach((item) => {
        item.confirm = productsIds.includes(item.productId)
          ? !item.confirm
          : item.confirm;
      });
    },
    selectAllCart: (state, action) => {
      const { confirm } = action.payload;
      state.products.forEach((item) => {
        item.confirm = confirm;
      });
    },
    removeOrderCart: (state) => {
      state.products = state.products.filter((item) => item.confirm !== 1);
      state.count = state.products.reduce((sum, p) => sum + p.qty, 0);
    },
    clearCart: (state) => {
      state.products = [];
      state.count = 0;
    },
  },
});

export const {
  addIntoCart,
  increaseQty,
  decreaseQty,
  removeFormCart,
  clearCart,
  selectCart,
  selectAllCart,
  removeOrderCart,
  insertAll,
} = cartReducer.actions;

export default cartReducer.reducer;
