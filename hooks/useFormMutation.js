import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";

export const useFormMutation = (mutationFn, form = null, id = null) => {
  return useMutation({
    mutationFn,
    onSuccess: (data) => {
      if (!data.success) throw new Error(data.message);
      if (!id && form) form.reset();

      toast.success(data.message);
    },
    onError: (data) => {
      toast.error(data.message);
    },
  });
};
