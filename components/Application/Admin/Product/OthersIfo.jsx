import { Card } from "@/components/ui/card";
import CustomFormField from "../../CustomFormField";
import Select from "@/components/Global/SearchSelect";

export const OthersIfo = ({ form }) => {
  return (
    <Card className="w-full p-5">
      {/* Tags */}
      {/* <CustomFormField
        form={form}
        label="Tags"
        name="tags"
        placeholder="Press Enter to Add Tag"
      /> */}

      {/* SKU */}
      <CustomFormField
        form={form}
        label="SKU"
        name="sku"
        placeholder="Enter SKU"
      />

      {/* Reading Age */}
      <CustomFormField form={form} label="Reading Age" name="readingAge">
        <Select
          options={[
            { label: "Select Reading Age", value: "" },
            { label: "3+", value: "3+" },
            { label: "5+", value: "5+" },
            { label: "8+", value: "8+" },
            { label: "12+", value: "12+" },
            { label: "Adult", value: "adult" },
          ]}
        />
      </CustomFormField>

      {/* Language */}
      <CustomFormField form={form} label="Language" name="language">
        <Select
          options={[
            { label: "Select Language", value: "" },
            { label: "Bangla", value: "bangla" },
            { label: "English", value: "english" },
          ]}
        />
      </CustomFormField>

      {/* Dimension */}
      <CustomFormField
        form={form}
        label="Dimension"
        name="dimension"
        placeholder="e.g 20X14X4 cm"
      />

      {/* Weight */}
      <CustomFormField
        form={form}
        label="Weight"
        name="weight"
        placeholder="e.g gm"
      />

      {/* Country */}
      <CustomFormField
        form={form}
        label="Country"
        name="country"
        placeholder="e.g Bangladesh"
      />

      {/* Color */}
      <CustomFormField
        form={form}
        label="Color"
        name="color"
        placeholder="e.g red"
      />
    </Card>
  );
};
