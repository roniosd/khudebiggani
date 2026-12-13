import { useInfiniteQuery } from "@tanstack/react-query";
import axios from "axios";

export const useGetAllMedia = (deleteType, limit = 10) => {
  const fetchMedias = async ({ pageParam }) => {
    const { data } = await axios.get(
      `/api/media?page=${pageParam}&&limit=${limit}&&deleteType=${deleteType}`
    );
    return data;
  };
  return useInfiniteQuery({
    queryKey: ["media_datas", deleteType],
    queryFn: fetchMedias,
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) =>
      lastPage.hasMore ? pages.length : undefined,
  });
};
