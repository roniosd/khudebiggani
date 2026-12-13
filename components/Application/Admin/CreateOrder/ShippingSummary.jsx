import { Card } from "@/components/ui/card";
import { Truck } from "lucide-react";

export const ShippingSummary = ({ shippingCharge }) => (
  <Card className="border-slate-200 dark:border-slate-800 dark:bg-slate-900">
    <div className="flex items-start gap-4">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
        <Truck size={24} />
      </div>

      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Shipping Summary
        </h3>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Inside Dhaka Tk.60, Outside Dhaka Tk.75
        </p>
      </div>

      <p className="ml-auto text-2xl font-bold text-violet-700 dark:text-violet-400">
        Tk.{shippingCharge}
      </p>
    </div>
  </Card>
);
