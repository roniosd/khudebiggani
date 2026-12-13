// hooks/useAdministrator.js

import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchAdministrator = async (id) => {
  const { data } = await axios.get(`/api/administrator/show/${id}`);
  return data;
};

export const useAdministrator = (id) => {
  return useQuery({
    queryKey: ["administrator", id],
    queryFn: () => fetchAdministrator(id),
    enabled: !!id,
  });
};
