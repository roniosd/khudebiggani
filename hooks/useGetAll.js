"use client";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useGetAll = (
  key,
  apiEndpoint,
  { page = 1, limit = 20, sort = "", ...options } = {},
) => {
  return useQuery({
    queryKey: [key, { page, limit, sort, ...options }],
    queryFn: async () => {
      const params = {
        page,
        limit,
        sort,
        ...options,
      };

      const { data } = await axios.get(apiEndpoint, { params });

      return data;
    },
    keepPreviousData: true,
  });
};
