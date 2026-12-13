"use client";

import React, { useState } from "react";
import { CardContent, CardTitle } from "@/components/ui/card";
import { MediaContent } from "./MediaContent";

export const AllMedias = () => {
  const [activeTab, setActiveTab] = useState("upload");
  const [entity, setEntity] = useState(null);
  const [isShow, setIsShow] = useState(false);

  const tabs = [
    { id: "upload", label: "Upload Files" },
    { id: "publishersPhoto", label: "Publisher Albums" },
    { id: "authorsPhoto", label: "Authors Albums" },
  ];

  return (
    <>
      <CardTitle className="py-3 px-5 bg-muted rounded-md">
        <h1 className="text-lg font-semibold">Media Albums</h1>
        <div className="flex gap-6 text-sm font-medium mt-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setEntity(null);
                setIsShow(false);
              }}
              className={`pb-2 transition cursor-pointer ${
                activeTab === tab.id
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-gray-600 hover:text-black dark:text-slate-50 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </CardTitle> 
      <CardContent className="">
        <MediaContent
          {...{ entity, setEntity, isShow, setIsShow, activeTab }}
        />
      </CardContent>
    </>
  );
};
