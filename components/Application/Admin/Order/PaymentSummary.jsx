import { Separator } from "@/components/ui/separator";
import { CardLayout } from "./CardLayout";

export const PaymentSummary = ({
  amount,
  shippingcharge,
  grandTotal,
  paymentMode,
}) => {
  return (
    <CardLayout title={"Payment Summary"}>
      {paymentMode && (
        <div className="flex justify-between">
          <span>Payment Method </span>
          <span>{paymentMode}</span>
        </div>
      )}
      <div className="flex justify-between">
        <span>Subtotal </span>
        <span>Tk.{Number(amount || 0).toLocaleString()}</span>
      </div>

      <div className="flex justify-between">
        <span>Shipping Charge</span>
        <span>Tk.{Number(shippingcharge || 0).toLocaleString()}</span>
      </div>

      <Separator />

      <div className="flex justify-between text-lg font-bold">
        <span>Total</span>

        <span>
          Tk.
          {grandTotal
            ? grandTotal.toLocaleString()
            : (
                Number(amount || 0) + Number(shippingcharge || 0)
              ).toLocaleString()}
        </span>
      </div>
    </CardLayout>
  );
};
