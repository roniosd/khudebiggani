import Select from "@/components/Global/SearchSelect";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { User } from "lucide-react";
import { sectionTitleClass } from "./createOrderConfig";
import ToggleButtonGroup from "@/components/Global/SegmentToggle";
import CustomFormField from "../../CustomFormField";

export const CustomerInformation = ({
  customerType,
  form,
  readerOption,
  selectedReader,
  setCustomerType,
  readerPending,
}) => (
  <Card className={"p-2"}>
    <div className={sectionTitleClass}>
      <User className="text-[#6D28F9]" size={23} />
      Customer Information
    </div>

    <div className="space-y-7">
      <ToggleButtonGroup
        value={customerType}
        onChange={setCustomerType}
        options={[
          {
            label: "No Existing Customer",
            value: "existing",
          },
          {
            label: "Yes, New Customer",
            value: "new",
            onClick: () => form.setValue("readerId", ""),
          },
        ]}
      />

      {customerType === "existing" ? (
        <ExistingCustomer
          {...{ readerPending, form, readerOption, selectedReader }}
        />
      ) : (
        <NewCustomer form={form} />
      )}
    </div>
  </Card>
);

const ExistingCustomer = ({
  form,
  readerOption,
  selectedReader,
  readerPending,
}) => (
  <div className="space-y-4">
    <CustomFormField form={form} label="Reader List" name="readerId">
      <Select
        pending={readerPending}
        searchholder="Search by name and phone"
        options={readerOption}
      />
    </CustomFormField>

    {selectedReader && <CustomerCard selectedReader={selectedReader} />}
  </div>
);

const CustomerCard = ({ selectedReader }) => (
  <div className="rounded-2xl border border-[#E8EAF2] bg-white p-5 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="flex size-12 items-center justify-center rounded-full bg-[#EEE7FF] text-lg font-bold text-[#6D28F9]">
          {selectedReader.fullname?.charAt(0) || "C"}
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-950">
            {selectedReader.fullname}
          </h3>
          <p className="text-sm text-slate-500">{selectedReader.phone}</p>
        </div>
      </div>
      <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">
        Existing Customer
      </Badge>
    </div>
    <div className="mt-5 grid gap-4 rounded-xl bg-[#F8F9FC] p-4 sm:grid-cols-2">
      <InfoItem label="Phone" value={selectedReader.phone || "N/A"} />
      <InfoItem label="Email" value="N/A" />
    </div>
  </div>
);

const InfoItem = ({ label, value }) => (
  <div>
    <p className="text-xs font-semibold uppercase text-slate-400">{label}</p>
    <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
  </div>
);

const NewCustomer = ({ form }) => (
  <div className="grid gap-5">
    <CustomFormField
      form={form}
      required
      label="Enter a reader name"
      name="fullname"
      placeholder={"Enter the reader name"}
    />

    <CustomFormField
      form={form}
      required
      label="Enter a reader phone"
      name="phone"
      placeholder={"Enter the reader phone"}
    />
    <CustomFormField
      form={form}
      type="email"
      label="Enter a reader email"
      name="email"
      placeholder={"Enter the reader email"}
    />
  </div>
);
