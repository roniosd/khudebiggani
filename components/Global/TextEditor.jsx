"use client";

import { Controller } from "react-hook-form";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useMemo, useRef } from "react";
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

export const TextEditor = ({ form, name = "description" }) => {
  const editor = useRef(null);
  const { resolvedTheme } = useTheme();

  const config = useMemo(
    () => ({
      readonly: false,
      theme: resolvedTheme,
      height: typeof window !== "undefined" && window.innerWidth < 640 ? 320 : 400,
      toolbarAdaptive: true,
      showCharsCounter: false,
      showWordsCounter: false,
      showXPathInStatusbar: false,
    }),
    [resolvedTheme],
  );
  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field }) => (
        <JoditEditor
          ref={editor}
          value={field.value}
          tabIndex={1}
          onBlur={(newContent) => field.onChange(newContent)}
          config={config}
        />
      )}
    />
  );
};
