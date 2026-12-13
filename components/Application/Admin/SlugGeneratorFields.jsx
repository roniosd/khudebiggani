import { useEffect } from "react";
import CustomFormField from "../CustomFormField";
import { slugifyfn } from "@/lib/utils";
import { useWatch } from "react-hook-form";

export const SlugGeneratorFields = ({
  form,
  name1,
  name2,
  name3,
  label,
  hideShotDes = false,
}) => {
  const watchedName = useWatch({
    control: form.control,
    name: name2,
  });

  useEffect(() => {
    form.setValue(name3, slugifyfn(watchedName || ""));
  }, [watchedName, form, name3]);
  return (
    <>
      {name1 && (
        <CustomFormField
          required
          form={form}
          label={`${label} (বাংলায় লিখুন)`}
          name={name1}
          placeholder={`${label} (বাংলায় লিখুন)`}
        />
      )}

      <CustomFormField
        required
        form={form}
        label={`${label} ${!hideShotDes ? "(Write in English)" : ""}`}
        name={name2}
        placeholder={`${label} ${!hideShotDes ? "(Write in English)" : ""}`}
      />

      <CustomFormField
        form={form}
        required
        readOnly
        label="Slug / Unique URL"
        name={name3}
        className="pointer-events-none"
        placeholder="Slug / Unique URL"
      />
    </>
  );
};
