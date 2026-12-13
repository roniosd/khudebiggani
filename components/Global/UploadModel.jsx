"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MediaContent } from "../Application/Admin/Media/MediaContent";
import { ImagePlus, UploadCloud, Trash2, X } from "lucide-react";
import { Card } from "../ui/card";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { FormLabel } from "../ui/form";

export const UploadModel = ({
  type,
  disabled,
  preview,
  setPreview,
  isFile,
  entity = null,
  children,
  className,
  label,
  required,
  isShow = false,
  multiple = false,
}) => {
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState("media");
  const [selected, setSelected] = useState([]);
  const [mediaCount, setMediaCount] = useState(0);

  const handleRemove = (e) => {
    e.stopPropagation();
    setPreview(null);
  };

  return (
    <>
      <Card
        className={cn(
          "w-full h-fit rounded-xl border border-dashed p-3",
          isFile ? "bg-input/20 rounded max-w-full" : "max-w-xs",
          className,
        )}
      >
        {label && (
          <FormLabel className={"text-lg -mb-2 text-accent-foreground "}>
            {label} {required && <span className="text-red-500">*</span>}
          </FormLabel>
        )}
        <Dialog
          open={open}
          onOpenChange={(val) => {
            if (disabled) return;
            if (val) {
              setPanel("media");
              setSelected([]);
            }
            setOpen(val);
          }}
        >
          <DialogTrigger asChild>
            {children ? (
              children
            ) : isFile ? (
              <div className="py-3 px-2 rounded-md -mt-2 border cursor-pointer w-full text-muted-foreground line-clamp-1 relative">
                {preview?.trim() || "Click or choose from media"}
                {preview?.trim() && (
                  <button
                    type="button"
                    onClick={handleRemove}
                    className="absolute cursor-pointer top-1/2 -translate-y-1/2 right-2"
                  >
                    <X size={20} className="text-red-500" />
                  </button>
                )}
              </div>
            ) : (
              <div className="group relative flex h-44 cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-dashed transition hover:border-primary sm:h-55">
                {/* Preview */}
                {preview ? (
                  <>
                    <Image
                      src={preview}
                      alt="Preview"
                      fill
                      className="object-contain p-2"
                    />

                    {/* Overlay actions */}
                    {!disabled && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={handleRemove}
                          className="bg-red-500 cursor-pointer text-white p-2 rounded-full"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  /* Empty state */
                    <div className="flex flex-col items-center gap-2 px-4 text-center">
                    <span className="rounded-full bg-primary/10 p-3"><UploadCloud size={28} className="text-primary" /></span>
                    <p className="text-sm font-semibold">ছবি নির্বাচন করুন</p>
                    <span className="text-xs text-gray-500">
                      Click or choose from media
                    </span>
                  </div>
                )}
              </div>
            )}
          </DialogTrigger>

          {/* Modal */}
          <DialogContent className="fixed bottom-0 left-1/2 top-auto flex max-h-[92dvh] w-full max-w-none translate-x-[-50%] translate-y-0 flex-col gap-3 overflow-hidden rounded-t-[2rem] rounded-b-none p-4 data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom sm:top-[50%] sm:bottom-auto sm:max-h-[90vh] sm:w-[94vw] sm:max-w-6xl sm:translate-y-[-50%] sm:rounded-2xl sm:p-6 sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95">
            <div className="mx-auto mb-1 h-1.5 w-20 shrink-0 rounded-full bg-slate-300 sm:hidden" />
            <DialogHeader className="shrink-0 pr-8 text-left">
              <div className="flex items-center gap-3">
                <span className="rounded-2xl bg-violet-100 p-3 text-violet-700"><ImagePlus className="size-6 sm:size-8" /></span>
                <div>
                  <DialogTitle className="text-lg sm:text-2xl">ছবি নির্বাচন করুন</DialogTitle>
                  <DialogDescription className="mt-1">আপলোড করা ছবি থেকে নির্বাচন করুন অথবা নতুন ছবি যোগ করুন</DialogDescription>
                </div>
              </div>
            </DialogHeader>
            <div className="min-h-0 w-full flex-1 overflow-y-auto pr-1">
              <div className="mb-4 grid grid-cols-2 rounded-2xl bg-slate-100 p-1">
                <button type="button" onClick={() => setPanel("media")} className={cn("rounded-xl px-3 py-3 text-sm font-semibold transition sm:text-base", panel === "media" ? "bg-violet-600 text-white shadow" : "text-slate-600")}>আপলোড করা ছবি ({mediaCount})</button>
                <button type="button" onClick={() => setPanel("upload")} className={cn("rounded-xl px-3 py-3 text-sm font-semibold transition sm:text-base", panel === "upload" ? "bg-violet-600 text-white shadow" : "text-slate-600")}>নতুন ছবি আপলোড</button>
              </div>
              <MediaContent
                activeTab={type}
                entity={entity}
                {...{ setPreview, setOpen, isShow, multiple, selected, setSelected, setMediaCount }}
                uploadOnly={panel === "upload"}
              />
            </div>
            {panel === "media" && (
              <div className="flex shrink-0 items-center justify-between gap-3 border-t pt-3">
                <span className="text-sm text-slate-500">নির্বাচিত: {selected.length}টি ছবি</span>
                <button type="button" disabled={!selected.length} onClick={() => { setPreview(multiple ? selected : selected[0]); setOpen(false); }} className="rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40">এই ছবি ব্যবহার করুন</button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </Card>
    </>
  );
};
