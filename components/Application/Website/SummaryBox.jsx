import { Card, CardContent } from "@/components/ui/card";

export const SummaryBox = ({
  totalMrp = 0,
  totalPrice = 0,
  totalDis = 0,
  shippingcharge = 0,
  children,
}) => {
  const totalAmount = Number(totalPrice) + Number(shippingcharge);

  return (
    <Card className="rounded shadow-none">
      <CardContent className={"p-0"}>
        <h2 className="text-xl font-medium mb-4 text-[#F7A509] uppercase font-sans">
          Order Details
        </h2>

        <LabelValue title="Total MRP" value={totalMrp} />

        <LabelValue title="Total Discount" value={totalDis} isNegative />

        <LabelValue title="Shipping Charge" value={shippingcharge} />

        <div className="flex justify-between font-semibold text-lg border border-[#D9E1E7] bg-[#F9F9F9] py-4 px-3 rounded-[9px]">
          <span>Total Amount</span>
          <span className="text-[#131045]">Tk.{totalAmount.toFixed(2)}</span>
        </div>
        {children}
      </CardContent>
    </Card>
  );
};

const LabelValue = ({ title, value = 0, isNegative }) => {
  return (
    <div className="flex justify-between font-medium px-2 my-5 text-base text-[#8B8B8B]">
      <span>{title}</span>
      <span className={"text-[#131045] font-semibold"}>
        {isNegative && "(-) "}Tk.{Number(value).toFixed(2)}
      </span>
    </div>
  );
};
