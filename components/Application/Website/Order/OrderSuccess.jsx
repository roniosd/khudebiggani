import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { READER_ORDER_SHOW } from "@/routes/ReaderRoute";
import { Check } from "lucide-react";
import { useRouter } from "next/navigation";

export const OrderSuccess = ({ setSuccess, success, order = {} }) => {
  const router = useRouter();

  const handleOpenChange = (open) => {
    if (!open) {
      router.push(READER_ORDER_SHOW(order?._id));
    }
    setSuccess(open);
  };
  return (
    <Dialog open={success} onOpenChange={handleOpenChange}>
      <DialogContent
        onInteractOutside={(e) => e.preventDefault()}
        className={"min-w-2xl"}
      >
        <DialogHeader>
          <DialogTitle>অর্ডার সফল হয়েছে</DialogTitle>
        </DialogHeader>
        <DialogDescription />

        <div className="relative w-full ">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-500 text-white">
              <Check size={40} strokeWidth={3} />
            </div>
          </div>

          {/* Message */}
          <div className="mt-6 text-center">
            <p className="bg-gray-100 p-4 rounded-lg text-gray-700">
              আপনার অর্ডার টি গৃহীত করা হয়েছে। পেমেন্ট কনফার্মেশনের জন্য আমাদের
              টিমের কাছ থেকে আপনার অর্ডার টি গৃহীত হয়েছে। ধন্যবাদ।
            </p>
          </div>

          {/* Order Meta */}
          <div className="flex items-center flex-wrap gap-10 mt-8 text-sm text-gray-600">
            <div>
              <p className="font-medium text-gray-500">Order number</p>
              <p className="font-semibold text-gray-800">{order?._id}</p>
            </div>

            <div>
              <p className="font-medium text-gray-500">Date</p>
              <p className="font-semibold text-gray-800">
                {new Intl.DateTimeFormat("en-US", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                }).format(new Date())}
              </p>
            </div>

            <div>
              <p className="font-medium text-gray-500">Total</p>
              <p className="font-semibold text-gray-800">{order.amount} BDT</p>
            </div>

            <div>
              <p className="font-medium text-gray-500">Payment Method</p>
              <p className="font-semibold text-gray-800">{order.paymentMode}</p>
            </div>
          </div>

          {/* Divider */}
          <div className="mt-8 text-center font-semibold text-orange-500 tracking-widest">
            ORDER DETAILS
          </div>

          {/* Items */}
          <div className="mt-6 space-y-3 text-sm">
            {order?.products?.map(({ productName, price, quantity }, index) => (
              <div
                key={index}
                className="flex justify-between border-b pb-2 text-gray-700"
              >
                <span>{productName}</span>
                <span>
                  Tk. {price} X {quantity} = {price * quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between text-gray-700">
              <span>Sub Total</span>
              <span>Tk. {order?.amount - order?.shippingcharge}</span>
            </div>

            <div className="flex justify-between text-gray-700">
              <span>Shipping</span>
              <span>Tk. {order.shippingcharge}</span>
            </div>

            <div className="flex justify-between text-lg font-semibold text-sky-600">
              <span>Total Price</span>
              <span>Tk. {order.amount}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
