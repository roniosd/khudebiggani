import { NormalTable } from "../NormalTable";
import { CardLayout } from "./CardLayout";

export const OrderedProducts = ({ data }) => {
  return (
    <CardLayout title={`Ordered Products (${data?.products?.length || 0})`}>
      <NormalTable headerlist={["Product", "Author", "Qty", "Price"]}>
        <tbody>
          {data?.products?.length > 0 ? (
            data.products.map(
              ({ _id, productName, author, quantity, price }) => (
                <tr
                  key={_id}
                  className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                >
                  <td className="px-6 py-2">{productName}</td>

                  <td className="px-6 py-2">{author}</td>

                  <td className="px-6 py-2">{quantity}</td>

                  <td className="px-6 py-2 font-medium text-green-600">
                    Tk.{Number(price).toLocaleString()}
                  </td>
                </tr>
              ),
            )
          ) : (
            <tr>
              <td
                colSpan={4}
                className="px-6 py-14 text-center text-sm text-slate-500 dark:text-slate-400"
              >
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </NormalTable>
    </CardLayout>
  );
};
