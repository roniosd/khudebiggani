import { PageTop } from "@/components/Global/PageTop";

export const FullPage = ({ page }) => {
  const { description, title, image } = page || {};
  const breadcrumb = [
    {
      label: title,
    },
  ];

  return (
    <>
      <PageTop
        {...{ breadcrumb }}
        image={
          image
            ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${image}`
            : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/Default-Banner-category.png`
        }
      />
      <div className="contener py-5">
        {description && (
          <div className="text-sm tracking-tight">
            <span
              className="prose"
              dangerouslySetInnerHTML={{
                __html: description,
              }}
            />
          </div>
        )}
      </div>
    </>
  );
};
