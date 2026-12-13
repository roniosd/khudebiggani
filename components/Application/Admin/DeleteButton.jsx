"use client";
import { useDeleteMutution } from "@/hooks/useDeleteMutution";
import { DeleteAlert } from "../DeleteAlert";

export const DeleteButton = ({
  icon,
  title,
  setClear = null,
  queryKey,
  apiEndPoint,
  ids,isButton
}) => {
  const { mutate } = useDeleteMutution(queryKey, apiEndPoint);

  return (
    <DeleteAlert
      onConfirm={() => {
        mutate({ ids });
        if (setClear) setClear();
      }}
      message={`You’re about to permanently delete ${
        ids?.length > 1 ? `${ids.length} selected actions` : `this action`
      }. Once deleted, the data will be removed from our servers and cannot be recovered. Please make sure you really want to continue before proceeding.`}
      icon={icon}
      label={title}
      isButton={isButton}
    />
  );
};
