"use client";

import axios from "axios";
import { useQuery } from "@tanstack/react-query";

export const useGetSingleData = (id, endpoint, key) => {
  const fetchData = async () => {
    const { data } = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/${endpoint}/${id}`,
    );
    return data;
  };

  return useQuery({
    queryKey: [key, id],
    queryFn: fetchData,
    enabled: !!id, 
  });
};
