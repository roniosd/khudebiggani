import { Card, CardTitle } from "@/components/ui/card";
import { SlugGeneratorFields } from "../SlugGeneratorFields";
import CustomFormField from "../../CustomFormField";
import Select from "@/components/Global/SearchSelect";
import { useGetAll } from "@/hooks/useGetAll";
import { ToggleButton } from "@/components/Global/ToggleButton";

export const BasicInfo = ({ form, isAdmin, setIsEditor, isEditor }) => {
  const { data: getcategory } = useGetAll("categoryOptions", "/api/options", {
    model: "category",
  });
  const options = getcategory?.data?.map((cat) => ({
    label: cat.nameinBangla,
    label2: cat.nameinEnglish,
    value: cat._id,
  }));

  const { data: getpublication } = useGetAll(
    "publisherOptions",
    "/api/options",
    {
      model: "publisher",
    },
  );
  const publicationoptions = getpublication?.data?.map((pub) => ({
    label: pub.bn_publication,
    label2: pub.en_publication,
    value: pub._id,
  }));

  const { data: getauthor } = useGetAll("authorsOptions", "/api/options", {
    model: "authors",
  });
  const authoroptions = getauthor?.data?.map((auth) => ({
    label: auth.bn_author,
    label2: auth.en_author,
    value: auth._id,
  }));

  return (
    <Card className="w-full p-5">
      <CardTitle className={"text-2xl font-bold"}>Book Information</CardTitle>
      <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full">
        <SlugGeneratorFields
          form={form}
          label="Book Name"
          name1="nameInBangla"
          name2="nameInEnglish"
          name3="bookSlug"
        />
        <div className="col-span-full">
          <CustomFormField
            form={form}
            label="Series Name"
            name="series"
            placeholder={"Enter The Series Name"}
          />{" "}
        </div>
        <CustomFormField
          form={form}
          required
          label="Book Category"
          name="categoryId"
        >
          <Select options={options || []} />
        </CustomFormField>
        {isAdmin && (
          <CustomFormField
            form={form}
            required
            label="Publisher"
            name="publisherId"
          >
            <Select options={publicationoptions || []} />
          </CustomFormField>
        )}
        <CustomFormField form={form} required label="Author" name="authorId">
          <Select options={authoroptions || []} />
        </CustomFormField>
        <CustomFormField
          form={form}
          label="অনুবাদক / Translator"
          name="translator"
          placeholder={"অনুবাদক / Translator"}
        />
        <CustomFormField form={form} required label="Status" name="status">
          <Select
            options={[
              { label: "Publihed", value: "1" },
              { label: "Unpublihed", value: "0" },
            ]}
          />
        </CustomFormField>

        <div className="flex items-center">
          <ToggleButton
            label={"Mark as Editor"}
            {...{ setStatus: setIsEditor, status: isEditor }}
          />
        </div>
      </div>
    </Card>
  );
};
