/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MediaContent } from "./MediaContent";
import { useGetAllMedia } from "@/hooks/useGetAllMedia";
import { useEffect, useState } from "react";

export function MediaModel({
  selectedMedia,
  setSelectedMedia,
  showDialog,
  setShowDialog,
  setShowNew,
}) {
  useEffect(() => {
    if (!showDialog) {
      // When dialog closes → restore scroll
      document.body.style.overflow = "auto";
      const body = document.body;

      body.classList.remove("overflow-hidden");
      body.classList.remove("fixed");
      body.classList.remove("inset-0");
    }
  }, [showDialog]);
  const [preData, setPreData] = useState([]);
  useEffect(() => {
    setPreData(selectedMedia);
  }, []);

  const { data, fetchNextPage, hasNextPage, isFetching, isFetchingNextPage } =
    useGetAllMedia("SD", 20);

  return (
    <Dialog open={showDialog} onOpenChange={setShowDialog}>
      <DialogTrigger asChild>
        <Button type="button" className={"w-fit bg-green-400"}>
          {selectedMedia.length ? "Update" : "Select"} Media
        </Button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-4/5 z-1000"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="flex justify-between items-center pt-3">
            Media
            <Button
              onClick={() => {
                setShowNew(true);
                setShowDialog(false);
              }}
            >
              Add New Image
            </Button>
          </DialogTitle>
          <DialogDescription>
            Select one or multiple media items
          </DialogDescription>
        </DialogHeader>

        <div className="h-120 overflow-auto">
          <MediaContent
            hide
            isMulti
            data={data?.pages || []}
            {...{
              selectedMedia,
              setSelectedMedia,
              fetchNextPage,
              isFetching,
              hasNextPage,
              isFetchingNextPage,
            }}
          />
        </div>

        <DialogFooter>
          <div className="w-full flex justify-between items-center">
            <Button
              onClick={() => setSelectedMedia([])}
              variant={"destructive"}
              disabled={!selectedMedia.length}
            >
              Clear all
            </Button>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setSelectedMedia(preData);
                  setShowDialog(false);
                }}
              >
                Close
              </Button>

              {selectedMedia.length > 0 && (
                <Button
                  onClick={() => {
                    setPreData(selectedMedia);
                    setShowDialog(false);
                  }}
                >
                  Select
                </Button>
              )}
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
