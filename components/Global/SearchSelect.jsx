"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  XIcon,
} from "lucide-react";
import { cn, getAvatarColor, getInitials } from "@/lib/utils";
import { SearchOptions } from "./SearchOptions";

// Max chips shown inside the trigger before collapsing into "+N"
const INLINE_LIMIT = 3;

// Image or initials avatar for an option
const OptionThumb = ({ option, isRound, size = "sm" }) => {
  const box = size === "lg" ? "size-10" : "w-7";

  return option.image ? (
    <Image
      src={option.image}
      width={40}
      height={40}
      alt={option.label}
      className={cn(box, "shrink-0 border border-slate-200 object-cover dark:border-border", isRound ? "rounded-full" : "rounded")}
    />
  ) : (
    <span className={cn(box, "flex shrink-0 items-center justify-center rounded-full font-semibold text-nowrap text-white", size === "lg" ? "text-xs" : "text-[9px]", getAvatarColor(option.label))}>
      {getInitials(option.label)}
    </span>
  );
};

function Select({
  options = [],
  value = [],
  onChange,
  placeholder = "Select options",
  searchholder = "Search something...",
  isMulti = false,
  className,
  isDisable = false,
  contentclass = "",
  pending = false,
  showInBottom = false,
  isRound,
  onlySearchable,
  oneByone = false,
  max,
}) {
  const [open, setOpen] = useState(false);

  const selectedValues = isMulti
    ? Array.isArray(value)
      ? value
      : []
    : value !== null && value !== undefined && value !== ""
      ? [value]
      : [];
  const maxCount = Number.isInteger(Number(max)) && Number(max) > 0 ? Number(max) : null;
  const selectableOptions = maxCount ? options.slice(0, maxCount) : options;

  const handleSelect = (option) => {
    if (isMulti) {
      if (
        !selectedValues.includes(option.value) &&
        maxCount &&
        selectedValues.length >= maxCount
      )
        return;

      onChange(
        selectedValues.includes(option.value)
          ? selectedValues.filter((item) => item !== option.value)
          : [...selectedValues, option.value],
      );
    } else {
      onChange(option.value);
      setOpen(false);
    }
    if (oneByone) {
      setOpen(false);
    }
  };

  const handleRemove = (item) => {
    if (isMulti) {
      onChange(selectedValues.filter((selected) => selected !== item));
    } else {
      onChange(null);
    }
  };

  const handleClearAll = () => onChange(isMulti ? [] : null);

  const allSelected =
    isMulti &&
    selectableOptions.length > 0 &&
    selectableOptions.every((option) => selectedValues.includes(option.value));

  const handleSelectAll = () => {
    onChange(
      allSelected
        ? selectedValues.filter(
            (selected) => !options.some((option) => option.value === selected),
          )
        : [
            ...new Set([
              ...selectedValues,
              ...selectableOptions.map((option) => option.value),
            ]),
          ],
    );
  };

  // Selected options in selection order (unknown values skipped)
  const selectedOptions = selectedValues
    .map((selectedValue) => options?.find((item) => item.value === selectedValue))
    .filter(Boolean);

  const singleOption = !isMulti ? selectedOptions[0] : null;

  // Compact chip used inside the trigger
  const renderInlineChips = () => {
    const visible = selectedOptions.slice(0, INLINE_LIMIT);
    const hidden = selectedOptions.length - visible.length;

    return (
      <>
        {visible.map((option) => (
          <span key={option.value} className="inline-flex max-w-44 items-center gap-1.5 rounded-full border border-[#F04A3F]/20 bg-[#FFF5F4] py-0.5 pr-1 pl-2 text-xs font-medium text-[#C8372E] dark:border-[#F04A3F]/30 dark:bg-[#F04A3F]/10 dark:text-[#FF8A80]">
            <span className="truncate">{option.label}</span>
            {!isDisable && (
              <span
                role="button"
                tabIndex={0}
                aria-label={`Remove ${option.label}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(option.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    handleRemove(option.value);
                  }
                }}
                className="flex size-4 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-[#F04A3F] hover:text-white"
              >
                <XIcon className="size-3" />
              </span>
            )}
          </span>
        ))}
        {hidden > 0 && (
          <span className="inline-flex shrink-0 items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            +{hidden}
          </span>
        )}
      </>
    );
  };

  // What the trigger shows
  const renderTriggerValue = () => {
    if (isMulti && selectedOptions.length > 0) {
      if (showInBottom) {
        return (
          <span className="flex items-center gap-2 text-sm">
            <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#F04A3F] text-xs font-semibold text-white">
              {selectedOptions.length}
            </span>
            <span className="text-foreground">টি নির্বাচিত</span>
          </span>
        );
      }
      return renderInlineChips();
    }

    if (singleOption) {
      return (
        <span className="flex min-w-0 items-center gap-2">
          {(singleOption.image || showInBottom) && <OptionThumb option={singleOption} isRound={isRound} />}
          <span className="truncate text-sm font-medium text-foreground">{singleOption.label}</span>
        </span>
      );
    }

    return <span className="truncate text-sm font-normal text-muted-foreground">{placeholder}</span>;
  };

  // Selected items panel shown below the field
  const renderBottomPanel = () => (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 dark:border-border dark:bg-input/20">
      <div className="mb-2 flex items-center justify-between gap-2 px-0.5">
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          নির্বাচিত{" "}
          <span className="text-[#F04A3F]">
            {selectedOptions.length}
            {maxCount ? `/${maxCount}` : ""}
          </span>
        </p>
        {!isDisable && (
          <button type="button" onClick={handleClearAll} className="rounded-md px-2 py-0.5 text-xs font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-[#F04A3F] dark:hover:bg-red-950/30">
            সব মুছুন
          </button>
        )}
      </div>

      <ul className="grid max-h-72 grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-2 overflow-y-auto pr-0.5">
        {selectedOptions.map((option, index) => (
          <li key={option.value} className="group flex min-w-0 items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-2 shadow-xs transition-colors hover:border-[#F04A3F]/40 dark:border-border dark:bg-card">
            <span className="w-4 shrink-0 text-center text-[11px] font-semibold text-slate-400">{index + 1}</span>
            <OptionThumb option={option} isRound={isRound} size="lg" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-foreground">{option.label}</span>
              {option.label2 && <span className="block truncate text-xs text-muted-foreground">{option.label2}</span>}
            </span>
            {!isDisable && (
              <button
                type="button"
                aria-label={`Remove ${option.label}`}
                onClick={() => handleRemove(option.value)}
                className="flex size-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-red-50 hover:text-[#F04A3F] dark:hover:bg-red-950/30"
              >
                <XIcon className="size-4" />
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="w-full min-w-0 space-y-2">
      {!onlySearchable ? (
        <Popover
          modal={false}
          open={open}
          onOpenChange={(nextOpen) => !isDisable && setOpen(nextOpen)}
        >
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              role="combobox"
              aria-expanded={open}
              disabled={isDisable}
              className={cn(
                "h-auto min-h-12 w-full justify-between gap-2 rounded-xl border-slate-200 bg-white px-3 py-2 font-normal shadow-xs transition-all hover:border-[#F04A3F]/50 hover:bg-white dark:border-border dark:bg-input/30 dark:hover:bg-input/40",
                open && "border-[#F04A3F] ring-3 ring-[#F04A3F]/15",
                className,
              )}
            >
              <div className="flex min-w-0 max-w-full flex-1 flex-wrap items-center gap-1.5 text-left">
                {renderTriggerValue()}
              </div>

              {!isDisable && (
                <div className="flex shrink-0 items-center gap-1">
                  {selectedValues.length > 0 && (
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label="Clear selection"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleClearAll();
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          event.stopPropagation();
                          handleClearAll();
                        }
                      }}
                      className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-[#F04A3F] dark:hover:bg-red-950/30"
                    >
                      <XIcon className="size-4" />
                    </span>
                  )}
                  <span className="h-5 w-px bg-slate-200 dark:bg-border" />
                  <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180 text-[#F04A3F]")} />
                </div>
              )}
            </Button>
          </PopoverTrigger>

          {!isDisable && (
            <PopoverContent
              sideOffset={6}
              align="start"
              onOpenAutoFocus={(e) => e.preventDefault()}
              className={cn(
                "z-1000 w-(--radix-popover-trigger-width) min-w-64 overflow-hidden rounded-xl border border-slate-200 bg-white p-0 shadow-xl dark:border-border dark:bg-card",
                contentclass,
              )}
            >
              <SearchOptions
                {...{
                  options,
                  selectedValues,
                  handleSelect,
                  handleSelectAll,
                  searchholder,
                  pending,
                  isMulti,
                  isRound,
                  max: maxCount,
                }}
              />
            </PopoverContent>
          )}
        </Popover>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs dark:border-border dark:bg-input/30">
          <SearchOptions
            popupshow
            {...{
              options,
              selectedValues,
              handleSelect,
              handleSelectAll,
              searchholder,
              pending,
              isMulti,
              isRound,
              max: maxCount,
            }}
          />
        </div>
      )}

      {showInBottom && isMulti && selectedOptions.length > 0 && renderBottomPanel()}
    </div>
  );
}

export default Select;
