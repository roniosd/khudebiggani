import districts from "@/public/JsonData/districts.json";
import upazilas from "@/public/JsonData/upazilas.json";
import CustomFormField from "../../CustomFormField";
import Select from "@/components/Global/SearchSelect";
import { useEffect, useMemo, useState } from "react";
import { useGetSingleData } from "@/hooks/useGetSingleData";
import { AddressCard } from "../../Website/Address/AddressCard";
import { useCalShipping } from "@/hooks/useCalShipping";
import { Button } from "@/components/ui/button";

export const DeliveryInputs = ({
  form,
  id,
  selectaddress,
  setSelectedAddress,
  totalQuantity,
}) => {
  const [newaddress, setNewAddress] = useState(false);
  const selectedDistrict = form.watch("districts");
  const { data } = useGetSingleData(id, "api/contectaddress/show", "address");

  const upazilaOptions = useMemo(() => {
    if (!selectedDistrict) return [];

    const currentDistrict = districts.find(
      (dist) => dist.name === selectedDistrict,
    );

    if (!currentDistrict) return [];

    return upazilas
      .filter((u) => u.district_id === currentDistrict.id)
      .sort((a, b) =>
        a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
      )
      .map((u) => ({
        value: u.name,
        label: u.name,
      }));
  }, [selectedDistrict]);

  const options = districts
    .slice()
    .sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
    )
    .map((d) => ({
      value: d.name,
      label: d.name,
    }));

  const charge = useCalShipping(
    selectedDistrict || selectaddress?.district || selectaddress?.city,
    totalQuantity,
  )?.shippingcharge;

  useEffect(() => {
    const currentCharge = form.getValues("shippingcharge");

    if (currentCharge !== charge) {
      form.setValue("shippingcharge", charge);
    }
  }, [charge, form]);

  return (
    <>
      {data?.data?.length > 0 && !newaddress ? (
        <>
          {" "}
          {data?.data?.map((item, index) => (
            <AddressCard
              key={item._id}
              item={item}
              {...{
                index,
                selectaddress,
                setSelectedAddress,
              }}
            />
          ))}
          <Button
            type="button"
            onClick={() => {
              setNewAddress(true);
              setSelectedAddress({});
            }}
          >
            New Address
          </Button>
        </>
      ) : (
        <>
          <CustomFormField
            form={form}
            required
            label="Select your districts"
            name="districts"
          >
            <Select options={options || []} />
          </CustomFormField>

          <CustomFormField
            form={form}
            required
            label="Select your thana/upazila"
            name="city"
          >
            <Select options={upazilaOptions || []} />
          </CustomFormField>

          <div className="col-span-full">
            <CustomFormField
              form={form}
              required
              label="Street Address"
              name="address"
              placeholder="House 12, Road 4, Area name"
            />
          </div>
        </>
      )}
      <CustomFormField
        form={form}
        label={`Shipping Inside`}
        name="shippingcharge"
        placeholder={"Enter shipping charge"}
      />
      {newaddress && (
        <Button
          variant={"destructive"}
          type="button"
          onClick={() => {
            setNewAddress(false);
          }}
        >
          Existing Address
        </Button>
      )}
    </>
  );
};
