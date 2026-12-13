import { Card, CardTitle } from "@/components/ui/card";
import CustomFormField from "../../CustomFormField";
import Select from "@/components/Global/SearchSelect";
import { TextEditor } from "@/components/Global/TextEditor";
import { Textarea } from "@/components/ui/textarea";
import { UploadModel } from "@/components/Global/UploadModel";
import { FormLabel } from "@/components/ui/form";
import ButtonWithLoading from "../../ButtonWithLoading";

export const AdditonalInfo = ({
  form,
  setLookInside,
  lookinside,
  isPending,
  title,
  books,
  categoryId,
  authorId,
}) => {
  const options = books
    ?.map((book) => ({
      label: book.nameInBangla,
      label2: book.nameInEnglish,
      value: String(book._id),
      isAuthorMatch: String(book.authorId) === String(authorId),
      isCategoryMatch: String(book.categoryId) === String(categoryId),
    }))
    ?.sort((a, b) => {
      if (a.isAuthorMatch && !b.isAuthorMatch) return -1;
      if (!a.isAuthorMatch && b.isAuthorMatch) return 1;

      // Then Category match
      if (a.isCategoryMatch && !b.isCategoryMatch) return -1;
      if (!a.isCategoryMatch && b.isCategoryMatch) return 1;

      return 0;
    });

  return (
    <Card className="w-full p-5">
      <CardTitle className={"text-2xl font-bold"}>
        Additional Information
      </CardTitle>
      <div className="gap-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  w-full">
        {/* <div className="col-span-full">
          <CustomFormField
            form={form}
            label="Enter a product descreption"
            name="desc"
          >
            <TextEditor form={form} />
          </CustomFormField>
        </div> */}
        <div className="col-span-full">
          <CustomFormField form={form} label="Flap" name="flap">
            <TextEditor form={form} />
          </CustomFormField>
        </div>
        <CustomFormField
          form={form}
          label="First Publication"
          name="year"
          placeholder={"Enter the Date"}
        />
        <CustomFormField
          form={form}
          label="Edition"
          name="edition"
          placeholder={"Enter the edition"}
        />
        <CustomFormField form={form} label="Cover Type" name="coverType">
          <Select
            options={[
              { label: "Select Cover Type", value: "" },
              { label: "Hardcover", value: "hardcover" },
              { label: "Paperback", value: "paperback" },
              { label: "Paperbinding", value: "paperbinding" },
            ]}
          />
        </CustomFormField>
        <CustomFormField
          form={form}
          label="Cover Designer"
          name="coverDesigner"
          placeholder={"Cover Designer"}
        />
        <CustomFormField
          form={form}
          label="Number of Pages"
          name="numberOfPages"
          placeholder={"Number of Pages"}
        />
        <div className="">
          <UploadModel
            type="upload"
            isFile
            label={"  Look Inside"}
            className={"lg:p-0 p-0 border-0 bg-transparent"}
            setPreview={setLookInside}
            preview={lookinside}
          />
        </div>
        <CustomFormField
          form={form}
          label="ISBN"
          name="isbn"
          placeholder={"ISBN"}
        />{" "}
        <CustomFormField form={form} label="Related Books" name="relatedBooks">
          <Select
            value={form.watch("relatedBooks") || []}
            onChange={(val) => form.setValue("relatedBooks", val)}
            options={options}
            isMulti
          />
        </CustomFormField>
        <div className="col-span-full mt-3">
          <ButtonWithLoading
            isPending={isPending}
            title={title}
            type={"submit"}
          />
        </div>
      </div>
    </Card>
  );
};
