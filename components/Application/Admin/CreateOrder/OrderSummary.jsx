import { Card } from "@/components/ui/card";

export const OrderSummary = ({
  grandTotal,
  selectedBooks,
  shippingCharge,
  subtotal,
}) => (
  <Card>
    <div className="space-y-4 text-lg">
      <SummaryRow
        label={`Subtotal (${selectedBooks.length} items)`}
        value={`Tk.${subtotal}`}
      />
      <SummaryRow label="Shipping Charge" value={`Tk.${shippingCharge}`} />
      <div className="border-t border-[#E8EAF2] pt-5">
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-950">Grand Total</span>
          <span className="text-4xl font-bold text-[#6D28F9]">
            Tk.{grandTotal}
          </span>
        </div>
      </div>
    </div>
  </Card>
);

const SummaryRow = ({ label, value, valueClassName = "text-slate-950" }) => (
  <div className="flex items-center justify-between text-slate-500">
    <span>{label}</span>
    <span className={`font-semibold ${valueClassName}`}>{value}</span>
  </div>
);
