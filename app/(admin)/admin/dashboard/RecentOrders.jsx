import { DeleteButton } from "@/components/Application/Admin/DeleteButton";
import { NormalTable } from "@/components/Application/Admin/NormalTable";
import { OrderDetails } from "@/components/Application/Admin/Order/OrderDetails";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetAll } from "@/hooks/useGetAll";
import { deliBg } from "@/lib/utils";
import { ADMIN_ORDER_DETAILS } from "@/routes/AdminPanelRoute";
import { Edit, Eye, Trash } from "lucide-react";
import Link from "next/link";

export const RecentOrders = (params) => {
  const { data } = useGetAll("orders", "/api/order", {
    page: 1,
    limit: 10,
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            Recent Orders
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Latest customer purchases
          </p>
        </div>

        <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
          View All
        </button>
      </div>

      <NormalTable
        headerlist={["Order ID", "Customer", "Status", "Amount", "Actions"]}
      >
        <tbody>
          {data?.data?.length > 0 ? (
            data?.data?.map(
              ({ _id, orderId, readername, deliverystatus, amount }) => (
                <tr
                  key={_id}
                  className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50 cursor-move"
                >
                  {[
                    orderId || _id,
                    readername,
                    deliverystatus,
                    Math.ceil(amount),
                  ]?.map((data, index) => (
                    <td key={index} className="px-6 py-2 capitalize">
                      {index === 5 ? (
                        <Badge className={deliBg[deliverystatus]}>
                          {deliverystatus}
                        </Badge>
                      ) : (
                        <div className="font-medium text-slate-800 dark:text-slate-200">
                          {data}
                        </div>
                      )}
                    </td>
                  ))}

                  {/* Actions */}
                  <td className="px-6 py-2">
                    <div className="flex items-center gap-3">
                      <Button asChild variant="outline">
                        <Link href={ADMIN_ORDER_DETAILS(_id)}>
                          <Eye color="blue" />
                        </Link>
                      </Button>
                    </div>
                  </td>
                </tr>
              ),
            )
          ) : (
            <tr>
              <td
                colSpan={7}
                className="px-6 py-14 text-center text-sm text-slate-500 dark:text-slate-400"
              >
                No section found
              </td>
            </tr>
          )}
        </tbody>
      </NormalTable>
    </div>
  );
};
