import { Button } from "@/components/ui/button";
import { RotateCcw, ShoppingCart } from "lucide-react";

export const StickyActionBar = ({ canCreateOrder, handleReset, isPending }) => (
  <div className="fixed inset-x-0 bottom-0 z-1 border-t border-slate-200 bg-white/95 px-6 py-6 backdrop-blur supports-backdrop-filter:bg-white/80 dark:border-slate-800 dark:bg-slate-950/95 dark:supports-backdrop-filter:bg-slate-950/80">
    <div className="mx-auto flex max-w-440 justify-end gap-4">
      <Button
        type="button"
        variant="outline"
        onClick={handleReset}
        className="dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        <RotateCcw size={20} />
        Reset
      </Button>

      <Button type="submit" disabled={!canCreateOrder || isPending}>
        <ShoppingCart size={20} />
        {isPending ? "Creating..." : "Create Order"}
      </Button>
    </div>
  </div>
);
