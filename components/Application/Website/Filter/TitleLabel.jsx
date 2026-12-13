import { Checkbox } from "@/components/ui/checkbox";

export const TitleLabel = ({
  title,
  setValues,
  values,
  name,
  updateFilter,
  value = null,
}) => {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <Checkbox
        checked={values.includes(value || title)}
        onCheckedChange={(checked) => {
          let updated;

          if (checked) {
            updated = [...values, value || title];
          } else {
            updated = values.filter((v) => v !== (value || title));
          }

          setValues(updated);
          updateFilter(name, updated);
        }}
        className="
    border-slate-300
    hover:border-[#F04A3F]
    focus-visible:ring-[#F04A3F]

    data-[state=checked]:bg-[#F04A3F]
    data-[state=checked]:border-[#F04A3F]
    [&_svg]:text-white
    [&_svg]:stroke-white
  "
      />
      <span className="capitalize text-base">{title}</span>
    </label>
  );
};
