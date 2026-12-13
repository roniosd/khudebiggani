"use client";

import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Loader2, Plus } from "lucide-react";
import { toast } from "react-toastify";
import { useRef, useState } from "react";

function UploadMedia({
  isMultiple,
  id = null,
  setShowDialog = null,
  setShowNew = null,
}) {
  const queryClient = useQueryClient();
  const inputRef = useRef(null);
  const [isPending, setIsPending] = useState(false);

  const uploadFiles = async (files) => {
    if (!files.length) return;

    setIsPending(true);
    const formData = new FormData();
    files.forEach((file) => formData.append("file", file));
    formData.append("mediaType", "upload");

    try {
      const { data } = await axios.post("/api/upload", formData);
      if (!data.success) throw new Error(data.message);

      toast.success("Media uploaded successfully");
      queryClient.invalidateQueries({ queryKey: ["media_datas"] });
      queryClient.invalidateQueries({ queryKey: ["publisher_media"] });
      setShowDialog?.(true);
      setShowNew?.(false);
    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Upload failed");
    } finally {
      setIsPending(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,application/pdf"
        multiple={isMultiple}
        className="hidden"
        onChange={(event) => uploadFiles(Array.from(event.target.files || []))}
      />
      <Button type="button" disabled={isPending} onClick={() => inputRef.current?.click()}>
        {isPending ? <Loader2 className="animate-spin" /> : <Plus />}
        {id ? "Update This Image" : "Upload an Image"}
      </Button>
    </>
  );
}

export default UploadMedia;
