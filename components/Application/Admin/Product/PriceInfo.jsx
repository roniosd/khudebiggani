import { Card, CardTitle } from "@/components/ui/card";
import CustomFormField from "../../CustomFormField";
import { useEffect } from "react";
import Select from "@/components/Global/SearchSelect";

export const PriceInfor = ({ form }) => {
  useEffect(() => {
    const coverPrice = form.getValues("coverPrice");
    const discount = form.getValues("discount");
    if (coverPrice && discount) {
      const sellPrice = coverPrice - (coverPrice * discount) / 100;
      form.setValue("salePrice", sellPrice.toFixed(2));
    }
  }, [form.watch(["coverPrice", "discount"])]);
  
  return (
    <Card className="w-full p-5">
      <CardTitle className={"text-2xl font-bold"}>Price Information</CardTitle>
      <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full">
        <CustomFormField
          form={form}
          type="number"
          required
          label="Enter a Cover Price"
          name="coverPrice"
          min={0}
          placeholder={"Enter the Cover Price"}
        />{" "}
        <CustomFormField
          form={form}
          type="number"
          required
          label="Enter a discount"
          min={0}
          max={100}
          name="discount"
          placeholder={"Enter the discount"}
        />
        <CustomFormField
          form={form}
          type="number"
          readOnly
          required
          label="Enter a Sell Price"
          name="salePrice"
          placeholder={"Enter the Sell Price"}
        />{" "}
        <CustomFormField
          form={form}
          type="number"
          min={0}
          required
          label="Stock"
          name="stock"
          placeholder={"Enter the stock"}
        />{" "}
        <CustomFormField
          form={form}
          required
          label="Sales Type"
          name="saleType"
        >
          <Select
            options={[
              { label: "Regular", value: "regular" },
              { label: "Pre-Order", value: "pre-order" },
            ]}
          />
        </CustomFormField>
        <CustomFormField
          form={form}  
          label="Pre-Order Ends"
          name="preOrderDate"
          placeholder={"Pre-Order Ends"}
        />
      </div>
    </Card>
  );
};
