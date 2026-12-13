"use client";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  auth: null,
  adminauth: null,
  publisherauth: null,
  authorauth: null,
};

export const authReducer = createSlice({
  name: "authStore",
  initialState,
  reducers: {
    login: (state, action) => {
      state.auth = action.payload;
    },
    logout: (state) => {
      state.auth = null;
    },
    adminLogin: (state, action) => {
      state.adminauth = action.payload;
    },
    adminLogout: (state) => {
      state.adminauth = null;
    },
    publisherLogin: (state, action) => {
      state.publisherauth = action.payload;
    },
    publisherLogout: (state) => {
      state.publisherauth = null;
    },
    authorLogin: (state, action) => {
      state.authorauth = action.payload;
    },
    authorLogout: (state) => {
      state.authorauth = null;
    },
  },
});

export const {
  login,
  logout,
  adminLogin,
  adminLogout,
  authorLogin,
  authorLogout,
  publisherLogin,
  publisherLogout,
} = authReducer.actions;
export default authReducer.reducer;
