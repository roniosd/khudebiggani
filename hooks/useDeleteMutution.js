import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";

export function useDeleteMutution(key, apiEndpoint) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ ids }) => {
      const response = await axios.delete(apiEndpoint, {
        data: {
          ids,
        },
      });

      return response.data;
    },
    onSuccess: (data) => {
      if (!data.success) throw new Error(data.message);
      toast.success(data.message);
      queryClient.invalidateQueries([key]);
    },
    onError: (error) => {
      toast.error(error.message + "HEll");
    },
  });
}
