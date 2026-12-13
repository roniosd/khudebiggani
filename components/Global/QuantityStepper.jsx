import { Minus, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

export const QuantityStepper = ({
  handleDecrease,
  handleIncrease,
  qty,
  className,
}) => (
  <div
    className={cn(
      "mx-auto flex h-10 items-center justify-between rounded-[10px] border border-[#E8EAF2] bg-white dark:bg-card dark:border-slate-600 px-2",
      className,
    )}
  >
    <Button
      className={"cursor-pointer disabled:cursor-not-allowed"}
      size="sm"
      type="button"
      variant="ghost"
      onClick={handleDecrease}
      disabled={qty <= 1}
    >
      <Minus size={16} />
    </Button>

    <span className="w-8 text-center font-medium">{qty}</span>

    <Button
      className={"cursor-pointer"}
      type="button"
      size="sm"
      variant="ghost"
      onClick={handleIncrease}
    >
      <Plus size={16} />
    </Button>
  </div>
);
