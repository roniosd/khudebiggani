"use client";
import { icons, Loader } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export const ButtonWithLoading = ({
  title,
  isPending,
  type,
  icon,
  className,
  ...props
}) => {
  return (
    <Button disabled={isPending} className={cn("disabled:cursor-not-allowed cursor-pointer w-60 h-10", className)} type={type} {...props}>
      {isPending && <Loader className="animate-spin" />}
      {icon && !isPending && icon}
      {title}
    </Button>
  );
};
export default ButtonWithLoading;
