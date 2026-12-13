import { Card } from "@/components/ui/card";
import { useGetAll } from "@/hooks/useGetAll";
import ProfileBlogCard from "./ProfileBlogCard";
import { useFormMutation } from "@/hooks/useFormMutation";
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const BlogSection = ({ id, setBlogId, setShow }) => {
  const { data } = useGetAll("blog", `/api/blog`, { uid: id });

  const mutationFn = async (ids) => {
    const { data } = await axios.delete(`/api/blog/delete`, {
      data: {
        ids,
      },
    });
    return data;
  };

  const queryClient = useQueryClient();

  const { mutate, isSuccess } = useFormMutation(mutationFn);
  useEffect(() => {
    if (isSuccess) {
      queryClient.invalidateQueries({ queryKey: ["blog"] });
    }
  }, [isSuccess, queryClient]);

  if (data?.data?.length === 0) return;

  return (
    <Card>
      {data?.data?.map((item) => (
        <ProfileBlogCard
          key={item?._id}
          {...{ setBlogId, setShow, mutate }}
          {...item}
          authid={id}
        />
      ))}
    </Card>
  );
};
