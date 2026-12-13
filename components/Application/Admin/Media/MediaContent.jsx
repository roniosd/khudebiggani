"use client";

import { useGetAll } from "@/hooks/useGetAll";
import { Check, FolderClosed, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import MediaUploader from "./MediaUploader";
import { useEffect } from "react";

export const MediaContent = ({
  activeTab,
  entity,
  setEntity,
  isShow,
  setIsShow,
  setPreview = null,
  setOpen = null,
  multiple = false,
  selected = [],
  setSelected = null,
  uploadOnly = false,
  setMediaCount = null,
}) => {
  const { data, isPending } = useGetAll("all-publisher", "/api/publisher/all");

  const publishers = data?.publishers || [];

  const { data: media, isLoading: mediaLoading } = useQuery({
    queryKey: ["publisher_media", entity, isShow, activeTab],
    enabled: !!entity || isShow || activeTab !== "publishersPhoto",
    queryFn: async () => {
      const { data } = await axios.get("/api/media", {
        params: {
          ...(entity ? { entity } : { fileFor: activeTab, entity: null }),
          limit: 100,
        },
      });

      return data;
    },
  });

  useEffect(() => {
    setMediaCount?.(media?.data?.length || 0);
  }, [media, setMediaCount]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center py-20 col-span-full">
        <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
      </div>
    );
  }

  return (
    <>
      {/* FOLDER VIEW */}
      {!entity && !isShow && activeTab === "publishersPhoto" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-5">
          <MediaUploader type={"publisher"} />
          {/* ALL PUBLICATION */}
          <div
            onClick={() => {
              setEntity(null);
              setIsShow(true);
            }}
            className="flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer hover:shadow-md"
          >
            <FolderClosed size={70} color="#f9d806" className="mb-2" />
            <h1 className="text-sm font-medium text-center">All Publication</h1>
          </div>

          {publishers.map((item) => (
            <div
              key={item._id}
              onClick={() => {
                setEntity(item._id);
                setIsShow(false);
              }}
              className="flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer hover:shadow-md"
            >
              <FolderClosed size={70} color="#f9d806" className="mb-2" />
              <h1 className="text-sm font-medium text-center">
                {item?.en_publication}
              </h1>
            </div>
          ))}
        </div>
      )}

      {/* MEDIA VIEW */}
      {(entity || isShow || activeTab !== "publishersPhoto") && (
        <div>
          {setEntity && setIsShow && activeTab && (
            <button
              onClick={() => {
                setEntity(null);
                setIsShow(false);
              }}
              className="mb-4 text-sm text-blue-500 hover:underline"
            >
              ← Back
            </button>
          )}
          {uploadOnly && <div className="py-8"><MediaUploader entity={entity} type={activeTab} /></div>}
          {!uploadOnly && <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3 md:grid-cols-6 lg:grid-cols-10">
            {activeTab === "publishersPhoto" && !entity && (
              <MediaUploader type={"publisher"} />
            )}
            {!isShow && (
              <MediaUploader className={'h-5 text-xs'} key={activeTab} entity={entity} type={activeTab} />
            )}
            {mediaLoading ? (
              <div className="flex items-center justify-center col-span-full">
                <Loader2 className="animate-spin w-6 h-6 text-gray-500" />
              </div>
            ) : (
              activeTab &&
              media?.data?.map((item) => {
                const url =
                  activeTab === "publishersPhoto" && isShow
                    ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/publishersphoto/${item.fileName}`
                    : entity && activeTab === "readersMedia"
                      ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/readersMedia/${entity}/${item.fileName}`
                      : entity
                        ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${entity}/${item.fileName}`
                        : activeTab === "upload"
                          ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${item.fileName}`
                          : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${activeTab.toLowerCase()}/${item.fileName}`;

                const isImage = item.fileType?.startsWith("image/");

                return (
                  <div key={item._id}>
                    {isImage ? (
                      <button type="button" className={`group relative block aspect-square w-full overflow-hidden rounded-xl border-2 bg-slate-100 transition hover:border-violet-500 active:scale-95 ${selected.includes(url) ? "border-violet-600" : "border-transparent"}`} onClick={() => { if (multiple) setSelected((items) => items.includes(url) ? items.filter((item) => item !== url) : [...items, url]); else setSelected([url]); }}>
                        <Image src={url} alt={item.fileName} fill sizes="(max-width: 640px) 30vw, 120px" className="object-cover transition group-hover:scale-105" />
                        {selected.includes(url) && <span className="absolute right-1.5 top-1.5 rounded-full bg-violet-600 p-1 text-white"><Check size={14} /></span>}
                      </button>
                    ) : (
                      <div>
                        <div
                          className="aspect-square w-full rounded-lg border cursor-pointer"
                          onClick={() => {
                            if (multiple) setSelected((items) => items.includes(item.fileName) ? items.filter((file) => file !== item.fileName) : [...items, item.fileName]);
                            else setSelected([item.fileName]);
                          }}
                        ></div>
                        <h1 className="text-sm text-center mt-2">
                          {" "}
                          {item.fileName}
                        </h1>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>}
        </div>
      )}
    </>
  );
};
