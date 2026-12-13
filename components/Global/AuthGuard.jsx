"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { logout } from "@/reducer/AuthReducer";
import axios from "axios";

export default function AuthGuard({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/check`,
        );

        if (data?.success === false) {
          dispatch(logout());
        }
      } catch (error) {
        console.log(error);
      }
    };

    checkAuth();
  }, []);

  return children;
}
