import { cn } from "@/lib/utils";

export const LabelRow = ({ label, value, children, className }) => (
  <div className={cn("flex gap-2 text-lg w-full justify-between", className)}>
    <span className="text-gray-500 dark:text-gray-400 text-nowrap">
      {label}:
    </span>

    {children || (
      <span className="font-medium text-gray-800 dark:text-gray-200 text-right">
        {value || "-"}
      </span>
    )}
  </div>
);
