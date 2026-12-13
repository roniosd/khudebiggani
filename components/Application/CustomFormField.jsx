"use client";
import React, { useState } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CustomFormField({
  form,
  label,
  readOnly,
  name,
  type = "text",
  placeholder,
  children,
  className,
  labelClassName,
  description,
  required,
  ...props
}) {
  const isPassword = type === "password";
  const [isHidden, setHidden] = useState(isPassword);
  const newType = isPassword ? (isHidden ? "password" : "text") : type;
  const descriptionId = description ? `${name}-description` : undefined;

  return (
    <div className="w-full">
      <FormField
        control={form.control}
        name={name}
        render={({ field }) => (
          <FormItem>
            {label && (
              <FormLabel
                className={cn(
                  "text-lg text-accent-foreground capitalize",
                  labelClassName,
                )}
              >
                {label} {required && <span className="text-red-500">*</span>}
              </FormLabel>
            )}
            <FormControl>
              <div className="relative">
                {children ? (
                  React.cloneElement(children, { ...field, name: field.name })
                ) : (
                  <Input
                    {...field}
                    {...props}
                    placeholder={placeholder}
                    type={newType}
                    required={required}
                    readOnly={readOnly}
                    aria-describedby={descriptionId}
                    className={cn(isPassword && "pr-12", className)}
                  />
                )}

                {isPassword && (
                  <button
                    type="button"
                    onClick={() => setHidden((v) => !v)}
                    aria-label={isHidden ? "Show password" : "Hide password"}
                    aria-pressed={!isHidden}
                    title={isHidden ? "Show password" : "Hide password"}
                    className="absolute top-1/2 right-0 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    {isHidden ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                )}
              </div>
            </FormControl>
            {description && (
              <p
                id={descriptionId}
                className="text-xs leading-5 text-muted-foreground sm:text-sm"
              >
                {description}
              </p>
            )}
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
