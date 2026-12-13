"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import { UploadCloud, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

export default function MediaUploader({ entity = null, type, className }) {
  const [files, setFiles] = useState([]);
  const queryClient = useQueryClient();
  const [uploading, setUploading] = useState(false);

  const uploadFiles = async (acceptedFiles) => {
    setUploading(true);

    const formData = new FormData();

    acceptedFiles.forEach((file) => {
      formData.append("file", file);
    });

    formData.append("mediaType", type);

    if (entity) formData.append("id", entity);

    try {
      await axios.post("/api/upload", formData);
      setFiles([]);
      toast.success(`Images uploaded successfully. and ${type}`);
      queryClient.invalidateQueries(["publisher_media"]);
    } catch (err) {
      console.error(err);
    }

    setUploading(false);
  };

  const onDrop = useCallback(async (acceptedFiles) => {
    const mapped = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: URL.createObjectURL(file),
      }),
    );

    setFiles(mapped);

    await uploadFiles(acceptedFiles);
  }, []);

  //  const [cropImage, setCropImage] = useState(null);

  //   const onDrop = useCallback((acceptedFiles) => {
  //     if (!acceptedFiles.length) return;

  //     setCropImage(URL.createObjectURL(acceptedFiles[0]));
  //   }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [],
      "application/pdf": [],
    },
  });

  return (
    <div className="space-y-6">
      <Card
        {...getRootProps()}
        className={cn(
          `border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition min-h-32 flex items-center justify-center
        ${isDragActive ? "border-blue-500 bg-blue-50" : "border-muted"}`,
          className,
        )}
      >
        <input {...getInputProps()} />

        {uploading ? (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <span className="rounded-full bg-violet-100 p-3"><UploadCloud size={28} className="text-violet-700" /></span>

            <p className="text-sm text-gray-600">
              {isDragActive
                ? "ছবি এখানে ছেড়ে দিন"
                : "নতুন ছবি আপলোড করুন"}
            </p>
          </div>
        )}
      </Card>

      {/* {cropImage && (
        <ImageCropDialog
          image={cropImage}
          onClose={() => setCropImage(null)}
          onSave={async (file) => {
            setCropImage(null);

            await uploadFiles([file]);
          }}
        />
      )} */}
    </div>
  );
}
