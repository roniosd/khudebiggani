import dayjs from "dayjs";
import Image from "next/image";
import "dayjs/locale/bn";
import { PageTop } from "@/components/Global/PageTop";

import BlogCard from "@/components/Application/Website/Blog/BlogCard";
import { ReactionSection } from "@/components/Application/Website/Blog/ReactionSection";
import { cleanText, imageUrl, siteUrl } from "@/lib/seo";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const res = await fetch(`${siteUrl}/api/blog/show/${encodeURIComponent(slug)}`, { cache: "no-store" });
  if (!res.ok) return { title: "ব্লগ পাওয়া যায়নি | BookMark", robots: { index: false, follow: true } };
  const { blog } = await res.json();
  const description = cleanText(blog?.postdes, "BookMark-এর বই ও পাঠ-সম্পর্কিত ব্লগ");
  const image = blog?.postimg && blog?.uid ? imageUrl(`readersMedia/${blog.uid}/${encodeURIComponent(blog.postimg)}`) : imageUrl("uploads/default-blog.png");
  return { title: `${blog.titleInBangla} | BookMark`, description, alternates: { canonical: `/blog/${slug}` }, openGraph: { title: blog.titleInBangla, description, url: `${siteUrl}/blog/${slug}`, type: "article", images: [{ url: image, alt: blog.titleInBangla }] }, twitter: { card: "summary_large_image", title: blog.titleInBangla, description, images: [image] } };
}

export const BlogDetails = async ({ params }) => {
  const { slug } = await params;
  const toBangla = (num) => num.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/blog/show/${slug}`,
    { cache: "no-store" },
  );

  if (!res.ok) {
    notFound();
  }

  const data = await res.json();

  const {
    titleInBangla,
    postdes,
    postAuthor,
    postimg,
    uid,
    createdAt,
    reactions,
    comments,
    _id: id,
  } = data?.blog ?? {};

  const { gender, readerPhoto } = data?.user;
  const readerimage = readerPhoto
    ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/readersMedia/${uid}/${readerPhoto}`
    : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${
        gender === "male"
          ? "Default-male-writter.png"
          : "default-writter-female.png"
      }`;
  const breadcrumb = [
    {
      label: slug,
    },
  ];
  return (
    <div className="contener py-5">
      <PageTop {...{ breadcrumb }} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-9 ">
          <div className="bg-white p-5">
            {/* Banner */}
            <div className="overflow-hidden rounded-sm">
              <Image
                src={
                  postimg && uid
                    ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/readersMedia/${uid}/${postimg}`
                    : `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/default-blog.png`
                }
                alt="Blog banner"
                width={1200}
                height={500}
                className="w-full h-50 lg:h-103 object-cover"
              />
            </div>

            <div className="flex justify-between flex-col lg:flex-row my-4 items-center gap-3">
              {/* Title */}
              <h1 className="lg:w-[70%] text-3xl text-[#131045] font-bold text-center lg:text-left">
                {titleInBangla}
              </h1>

              {/* Author */}
              <div className="lg:w-[30%] flex items-center gap-3 text-sm text-gray-600">
                <div className="size-13 relative">
                  <Image
                    src={readerimage}
                    alt="Author"
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <div className="text-sm">
                  <h1 className=" font-medium text-[#131045]">{postAuthor}.</h1>
                  <span className="text-[#7B7C7C]">
                    {toBangla(
                      dayjs(createdAt).locale("bn").format("D MMMM, YYYY"),
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div
              className="prose text-lg text-[#444444] text-justify"
              dangerouslySetInnerHTML={{
                __html: postdes,
              }}
            />
          </div>
          <ReactionSection
            {...{ reactions, comments, id }}
            userReactions={data?.reactions}
          />
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow p-4">
            <h3 className="font-semibold mb-4">এই ধরনের আরও গল্প</h3>

            <BlogCard
              postReaderPhoto={readerPhoto}
              postReaderGender={gender}
              {...{
                titleInBangla,
                postimg,
                uid,
                postdes,
                postAuthor,
                createdAt,
                slug,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default BlogDetails;
