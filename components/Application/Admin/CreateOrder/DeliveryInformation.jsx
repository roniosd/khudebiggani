import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Truck } from "lucide-react";
import { sectionTitleClass } from "./createOrderConfig";
import { DeliveryInputs } from "../Order/DeliveryInputs";

export const DeliveryInformation = ({
  form,
  id,
  selectaddress,
  setSelectedAddress,
  totalQuantity,
}) => (
  <Card className={"p-2"}>
    <div className={sectionTitleClass}>
      <Truck className="text-[#6D28F9]" size={23} />
      Delivery Information
    </div>
    <div className="grid gap-5">
      <DeliveryInputs
        {...{
          form,
          id,
          selectaddress,
          setSelectedAddress,
          totalQuantity,
        }}
      />
    </div>
  </Card>
);
