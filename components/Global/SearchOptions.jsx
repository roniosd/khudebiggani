"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { CheckIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Checkbox (multi) or radio (single) indicator
const SelectIndicator = ({ checked, isMulti }) => (
  <span className={cn("flex size-5 shrink-0 items-center justify-center border transition-colors", isMulti ? "rounded-md" : "rounded-full", checked ? "border-[#F04A3F] bg-[#F04A3F] text-white" : "border-slate-300 bg-white dark:border-slate-600 dark:bg-transparent")}>
    {checked && <CheckIcon className="text-white" size={13} strokeWidth={3} />}
  </span>
);

export const SearchOptions = ({
  options = [],
  selectedValues = [],
  handleSelect,
  handleSelectAll,
  searchholder = "খুঁজুন...",
  pending = false,
  isMulti = false,
  isRound = false,
  onSearchChange,
  className,
  popupshow,
  max,
}) => {
  const listRef = useRef(null);
  const [searchValue, setSearchValue] = useState("");

  // Detect actual option changes, including async search results.
  const optionsKey = useMemo(
    () => options.map((option) => option.value).join("|"),
    [options],
  );

  // Always return to the top when searching or results change.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [searchValue, optionsKey]);

  const selectableOptions = max ? options.slice(0, max) : options;

  const allSelected =
    selectableOptions.length > 0 &&
    selectableOptions.every((option) => selectedValues.includes(option.value));

  const limitReached = isMulti && max && selectedValues.length >= max;

  const handleSearch = (value) => {
    setSearchValue(value);
    onSearchChange?.(value);
  };

  return (
    <Command className="flex min-h-0 flex-col overflow-hidden bg-transparent capitalize">
      <div
        className={cn(
          "shrink-0 border-b border-slate-100 px-2 py-1 dark:border-border",
          className,
        )}
      >
        <CommandInput
          autoFocus
          placeholder={searchholder}
          onValueChange={handleSearch}
          className="h-10 text-sm"
        />
      </div>

      <CommandList
        onWheel={(event) => event.stopPropagation()}
        onTouchMove={(event) => event.stopPropagation()}
        ref={listRef}
        className={cn(
          "max-h-[min(18rem,45vh)] min-h-0 overflow-x-hidden overflow-y-auto overscroll-y-contain touch-pan-y p-1.5",
          popupshow && "max-h-40",
        )}
      >
        <CommandEmpty className="py-8 text-center text-sm text-muted-foreground">
          {pending ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 size={16} className="animate-spin" />
              তথ্য লোড হচ্ছে...
            </span>
          ) : (
            "কোনো ফলাফল পাওয়া যায়নি"
          )}
        </CommandEmpty>

        <CommandGroup className="p-0">
          {isMulti && options.length > 0 && (
            <CommandItem
              value="__select_all__"
              onSelect={handleSelectAll}
              className="mb-1.5 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 data-[selected=true]:bg-slate-50 dark:border-border dark:text-slate-200 dark:data-[selected=true]:bg-slate-800/60"
            >
              <SelectIndicator checked={allSelected} isMulti />
              <span className="flex-1">{allSelected ? "সব নির্বাচন সরান" : "সব নির্বাচন করুন"}</span>
              <span className="text-xs font-medium text-muted-foreground">{selectableOptions.length}</span>
            </CommandItem>
          )}

          {options.map((option) => {
            const selected = selectedValues.includes(option.value);

            return (
              <CommandItem
                key={option.value}
                disabled={option.disabled}
                value={String(option.value)}
                keywords={[String(option.label ?? ""), String(option.label2 ?? "")]}
                onSelect={() => handleSelect(option)}
                className={cn(
                  "mb-1 flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-slate-700 transition-colors data-[selected=true]:bg-slate-50 data-[selected=true]:text-slate-900 dark:text-foreground dark:data-[selected=true]:bg-slate-800/60 data-disabled:cursor-not-allowed data-disabled:opacity-40 data-disabled:pointer-events-none",
                  selected && "border-[#F04A3F]/20 bg-[#FFF5F4] text-[#C8372E] data-[selected=true]:bg-[#FFECEA] data-[selected=true]:text-[#C8372E] dark:border-[#F04A3F]/30 dark:bg-[#F04A3F]/10 dark:text-[#FF8A80] dark:data-[selected=true]:bg-[#F04A3F]/15",
                  !selected && limitReached && "opacity-50",
                )}
              >
                <SelectIndicator checked={selected} isMulti={isMulti} />

                {option.image && (
                  <img
                    src={option.image}
                    alt={option.label}
                    className={cn(
                      "h-14 w-10 shrink-0 rounded-md border border-slate-100 object-contain dark:border-border",
                      isRound && "size-10 rounded-full object-cover",
                    )}
                  />
                )}

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium lg:text-base">
                    {option.label || option.label2 || "Unnamed option"}
                  </span>

                  {option.label2 && (
                    <span className="mt-0.5 block truncate whitespace-pre-line text-xs text-muted-foreground lg:text-sm">
                      {option.label2}
                    </span>
                  )}
                </span>
              </CommandItem>
            );
          })}
        </CommandGroup>
      </CommandList>

      {isMulti && options.length > 0 && (
        <div className="flex shrink-0 items-center justify-between border-t border-slate-100 bg-slate-50/70 px-3 py-2 text-xs text-muted-foreground dark:border-border dark:bg-input/20">
          <span>
            <span className="font-semibold text-[#F04A3F]">{selectedValues.length}</span>
            {max ? `/${max}` : ""} টি নির্বাচিত
          </span>
          {limitReached && <span className="font-medium text-amber-600">সর্বোচ্চ সীমা পূর্ণ</span>}
        </div>
      )}
    </Command>
  );
};
