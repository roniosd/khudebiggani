import { ShoppingCart } from "lucide-react";

export const CreateOrderHeader = ({ title }) => (
  <div className="mb-10 flex items-start gap-5">
    <div className="flex size-14 items-center justify-center rounded-2xl bg-violet-700 text-white shadow-sm transition-colors dark:bg-violet-600">
      <ShoppingCart size={30} />
    </div>

    <div>
      <h1 className="text-4xl font-bold tracking-normal text-slate-900 dark:text-slate-100">
        {title}
      </h1>

      <p className="mt-3 text-xl text-slate-500 dark:text-slate-400">
        Create order for existing or new customer
      </p>
    </div>
  </div>
);