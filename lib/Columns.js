"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import InvoicePDF from "@/components/pdf/InvoicePDF";
import {
  ADMIN_ORDER_DETAILS,
  ADMIN_READER_DETAILS,
} from "@/routes/AdminPanelRoute";
import dayjs from "dayjs";
import { BsPerson } from "react-icons/bs";
import { Copy, Download, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { formatActions } from "./formate";
import { cn, deliBg, getInitials, txnBg } from "./utils";
import { CheckCircle2 } from "lucide-react";

import { MakeAsAuthor } from "@/components/Application/Admin/Reader/MakeAsAuthor";

const normalize = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");

export const isPhoneMatch = (author, reader) =>
  normalize(author?.authorPhone) === normalize(reader?.phone);

export const isEmailMatch = (author, reader) =>
  normalize(author?.authorEmail) === normalize(reader?.email);

export const isAccountVerified = (row) =>
  isPhoneMatch(row, row) && isEmailMatch(row, row);

const imageUrl = (path, fallback) => {
  const source = path || fallback;

  if (!source) return undefined;
  if (/^https?:\/\//i.test(source)) return source;

  return `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/${source.replace(/^\/+/, "")}`;
};

const statusBadge = (
  status,
  active,
  inactive,
  inactiveVariant = "destructive",
) => (
  <Badge variant={Number(status) === 1 ? "default" : inactiveVariant}>
    {Number(status) === 1 ? active : inactive}
  </Badge>
);
export function linkColumn(url, label) {
  return (
    <Link
      href={url}
      target="_blank"
      className="hover:text-blue-600 hover:underline"
    >
      {label}
    </Link>
  );
}
const ImageShow = (src, alt, classname) => (
  <Image
    width={80}
    height={120}
    src={imageUrl(src, "/uploads/default-book.png")}
    alt={alt}
    className={cn("w-10 h-14 object-cover rounded", classname)}
  />
);

/* Category Columns */
export const Categorycolumns = [
  {
    name: "Category Name(en)",
    selector: (row) => row.nameinEnglish,
    sortable: true,
  },
  {
    name: "Category Name(bn)",
    selector: (row) => row.nameinBangla,
    sortable: true,
  },
  { name: "Category Slug", selector: (row) => row.slug, sortable: true },
  {
    name: "Category Type",
    selector: (row) => row.categoryType,
    sortable: true,
  },
  {
    name: "Category status",
    selector: (row) => statusBadge(row.status, "Published", "Unpublished"),
    sortable: true,
  },
];

/* Category Columns */

export const Ordercolumns = [
  {
    name: "Order Overview",
    cell: (row) => {
      const address = `${row.address?.address},${row.address?.city},${row.address?.districts}`;
      return (
        <div className="w-full py-4 space-y-3">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-primary">
              <BsPerson size={20} />
              <Link
                href={ADMIN_READER_DETAILS(row.readerId)}
                className="font-semibold  hover:underline"
              >
                {row.readername}
              </Link>

              <Badge className={deliBg[row.deliverystatus]}>
                {row.deliverystatus}
              </Badge>
            </div>

            <span className="text-xs text-muted-foreground">
              {dayjs(row.createdAt).format("DD MMM YYYY hh:mm A")}
            </span>
            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="outline">
                <Link href={ADMIN_ORDER_DETAILS(row?._id)}>
                  <Eye className="size-4 mr-2" />
                  Details
                </Link>
              </Button>

              <Button size="sm" variant="outline">
                <PDFDownloadLink
                  className="flex gap-2"
                  document={<InvoicePDF data={row} />}
                  fileName={`invoice-${row.orderId || row._id}.pdf`}
                >
                  {({ loading }) => (
                    <>
                      <Download className="size-4 mr-2" />
                      {loading ? "Loading..." : "Invoice"}
                    </>
                  )}
                </PDFDownloadLink>
              </Button>
            </div>
          </div>

          {/* Order Info */}
          <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-muted-foreground">Order ID</p>

              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/orders/${row._id}`}
                  className="font-medium hover:text-primary"
                >
                  #{row.orderId || row._id?.slice(-8)}
                </Link>

                <button onClick={() => copyText(row.orderId || row._id)}>
                  <Copy size={14} />
                </button>
              </div>
            </div>

            <div>
              <p className="text-muted-foreground">Phone</p>

              <div className="flex items-center gap-2">
                <span>{row.address?.phone}</span>

                <button onClick={() => copyText(row.address?.phone)}>
                  <Copy size={14} />
                </button>
              </div>
            </div>

            <div>
              <p className="text-muted-foreground">Amount</p>

              <p className="font-semibold text-green-600">
                Tk.{row.amount?.toLocaleString()}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">Items</p>

              <p className="font-medium">{row.products?.length || 0}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Payment</p>

              <Badge className={txnBg[row.transectionstatus]}>
                {row.transectionstatus}
              </Badge>
            </div>
          </div>

          {/* Address */}
          <div className="text-xs text-muted-foreground flex items-center gap-2 w-1/2">
            {address}
            <button onClick={() => copyText(address)}>
              <Copy size={14} />
            </button>
          </div>
        </div>
      );
    },
  },
];

/* Product Columns */
export const Productcolumns = [
  {
    name: "ID",
    selector: (row, index) => index,
    cell: (row, index) => Number(index + 1),
    sortable: true,
    width: "60px",
  },

  {
    name: "Cover",
    width: "84px",
    cell: (row) =>
      ImageShow(
        row?.cover &&
          row?.publisherId &&
          `/uploads/${row.publisherId}/${encodeURIComponent(row.cover)}`,
        row?.nameInEnglish,
      ),
  },

  {
    name: "Book Name (BN)",
    minWidth: "190px",
    wrap: true,
    cell: (row) => <div className="line-clamp-2 py-1 font-medium leading-5">{linkColumn(`/${row.bookSlug}`, row.nameInBangla || row.nameInEnglish || "Untitled book")}</div>,
    sortable: true,
  },
  {
    name: "Author Name",
    minWidth: "150px",
    wrap: true,
    cell: (row) => <div className="line-clamp-2 py-1 leading-5">{row.authorBnName ? linkColumn(`/${row.authorSlug}`, row.authorBnName) : <span className="text-muted-foreground">Not assigned</span>}</div>,
    sortable: true,
  },
  {
    name: "Category Name",
    minWidth: "150px",
    wrap: true,
    cell: (row) => <div className="line-clamp-2 py-1 leading-5">{row.categoryBnName ? linkColumn(`/${row.categorySlug}`, row.categoryBnName) : <span className="text-muted-foreground">Not assigned</span>}</div>,
    sortable: true,
  },
  {
    name: "Sale Price",
    selector: (row) => `Tk.${row.salePrice}`,
    width: "105px",
    sortable: true,
  },

  {
    name: "Discount",
    selector: (row) => `${Number(row.discount || 0).toFixed(2)}%`,
    width: "105px",
    sortable: true,
  },

  {
    name: "Stock",
    width: "95px",
    cell: (row) => (
      <Badge
        variant={
          row.stock >= 50 ? "default" : row.stock < 50 ? "destructive" : "ghost"
        }
      >
        {row.stock}
      </Badge>
    ),
    sortable: true,
  },

  {
    name: "Publisher",
    minWidth: "155px",
    wrap: true,
    selector: (row) => row.publisherBnName,
    cell: (row) => <div className="line-clamp-2 py-1 leading-5">{row.publisherBnName ? linkColumn(`/${row.publisherSlug}`, row.publisherBnName) : <span className="text-muted-foreground">Not assigned</span>}</div>,
    sortable: true,
  },
  {
    name: "Status",
    minWidth: "130px",
    cell: (row) => <div className="flex flex-col items-start gap-1 py-1 text-xs"><span className="whitespace-nowrap text-muted-foreground">{dayjs(row.createdAt).format("DD MMM, YYYY")}</span>{statusBadge(row.status, "Published", "Unpublished")}</div>,
    sortable: true,
  },
];

export const Couponcolumns = [
  { name: "Coupon code", selector: (row) => row.code, sortable: true },
  {
    name: "Coupon disconut",
    selector: (row) => row.couponDiscount,
    sortable: true,
  },
  { name: "Min Amount", selector: (row) => row.minAmount, sortable: true },
  {
    name: "Validity ",
    selector: (row) => (
      <Badge variant="default">{new Date(row.validity).toDateString()}</Badge>
    ),
    sortable: true,
  },
];

export const Collectioncolumns = [
  { name: "Title", selector: (row) => row.titleInBangla, sortable: true },
  {
    name: "Slug",
    selector: (row) => row.slug,
    sortable: true,
  },

  {
    name: "Status ",
    selector: (row) => statusBadge(row.status, "Active", "Inactive"),
    sortable: true,
  },
];

export const RoleColumns = [
  { name: "Role Name", selector: (row) => row.name, sortable: true },
  {
    name: "Route Actions",
    cell: (row) => (
      <div className="whitespace-normal wrap-break-word">{row.actions}</div>
    ),
  },
  {
    name: "Route Status",
    cell: (row) => statusBadge(row.status, "Active", "Inactive"),
    sortable: true,
  },
];

export const Readercolumns = [
  {
    name: "Profile",
    sortable: false,
    cell: (row) => (
      <Avatar className="h-10 w-10">
        <AvatarImage
          className="rounded-full size-10 object-cover"
          src={imageUrl(`readersMedia/${row?._id}/${row?.readerPhoto}`)}
          alt={row?.fullname ?? "Profile"}
        />
        <AvatarFallback>{getInitials(row?.fullname)}</AvatarFallback>
      </Avatar>
    ),
  },

  {
    name: "Full Name",
    selector: (row) => row.fullname,
    sortable: true,
  },

  {
    name: "Email",
    selector: (row) => row.email,
    sortable: true,
  },

  {
    name: "Phone",
    selector: (row) => row.phone,
    sortable: true,
  },

  {
    name: "Account Status",
    cell: (row) => statusBadge(row.status, "Active", "Inactive"),
    sortable: true,
  },

  {
    name: "Joined",
    selector: (row) => dayjs(row.createdAt).format("DD MMM,  YYYY"),
    sortable: true,
  },
];

export const AuthorClaimcolumns = [
  {
    name: "Reader",
    selector: (row) => row.fullname,
    sortable: true,
  },
  {
    name: "Reader Email",
    cell: (row) => (
      <div className="flex items-center gap-2">
        {row.email}
        {isEmailMatch(row, row) && (
          <CheckCircle2 className="size-4 text-green-600" />
        )}
      </div>
    ),
    sortable: true,
  },
  {
    name: "Reader Phone",
    cell: (row) => (
      <div className="flex items-center gap-2">
        {row.phone}
        {isPhoneMatch(row, row) && (
          <CheckCircle2 className="size-4 text-green-600" />
        )}
      </div>
    ),
    sortable: true,
  },
  {
    name: "Author",
    selector: (row) => row.authorName,
    sortable: true,
  },
  {
    name: "Author Email",
    selector: (row) => row.authorEmail,
    sortable: true,
  },
  {
    name: "Author Phone",
    selector: (row) => row.authorPhone,
    sortable: true,
  },
  {
    name: "Account Status",
    cell: (row) =>
      statusBadge(isAccountVerified(row), "Verified", "Not Verified"),
    sortable: true,
  },
  {
    name: "Action",
    cell: (row) => <MakeAsAuthor id={row?._id} authorId={row?.authorId} />,
    sortable: true,
  },
];

export const Reviewcolumns = [
  {
    name: "Book Name",
    selector: (row) => row.bookName,
    sortable: true,
    cell: (row) => linkColumn(`/${row?.slug}`, row.bookName),
  },
  {
    name: "Reader Name",
    cell: (row) =>
      linkColumn(ADMIN_READER_DETAILS(row.readerId), row.readerName),
    selector: (row) => row.readerName,
    sortable: true,
  },

  { name: "Rating", selector: (row) => row.rating, sortable: true },
  {
    name: "Review Date",
    selector: (row) => dayjs(row.createdAt).format("DD MMM YYYY hh:mm A"),
    sortable: true,
  },
  {
    name: "Product Review",
    width: "400px",
    cell: (row) => (
      <div className="whitespace-normal wrap-break-word line-clamp-2">
        {" "}
        {row.review.replace(/<[^>]*>/g, "")}
      </div>
    ),
  },
];

export const Authorcolumns = [
  {
    name: "Profile",
    sortable: false,
    cell: (row) => (
      <Avatar className="h-10 w-10">
        <AvatarImage
          src={imageUrl(`uploads/authorsphoto/${row?.photo}`)}
          alt={row?.en_author ?? "Profile"}
        />
        <AvatarFallback>{getInitials(row?.en_author)}</AvatarFallback>
      </Avatar>
    ),
  },
  {
    name: "Author",
    selector: (row) => row.en_author,
    cell: (row) => linkColumn(`/${row.authorSlug}`, row.en_author),
    sortable: true,
  },
  {
    name: "বাংলা নাম",
    selector: (row) => row.bn_author,
    sortable: true,
  },
  {
    name: "Gender",
    selector: (row) => row.gender,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row) => row.email || "-",
  },
  {
    name: "Phone",
    selector: (row) => row.phone || "-",
  },
  {
    name: "Status",
    selector: (row) => statusBadge(row.status, "Active", "Inactive"),
    sortable: true,
  },
];

export const Blogcolumns = [
  {
    name: "Thumbnail",
    sortable: false,
    cell: (row) =>
      ImageShow(
        row.postimg && row.uid && `/readersMedia/${row.uid}/${row.postimg}`,
        row?.titleInBangla,
        "w-auto",
      ),
  },

  {
    name: "Title",
    selector: (row) => (
      <Link
        href={`/blog/${row.slug}`}
        className="font-semibold hover:text-blue-500"
      >
        #{row.titleInBangla}
      </Link>
    ),
    sortable: true,
    wrap: true,
  },

  {
    name: "Author",
    selector: (row) => row.postAuthor || "-",
    sortable: true,
  },

  {
    name: "Views",
    selector: (row) => row?.viewcount || 0,
    sortable: true,
  },

  {
    name: "Status",
    cell: (row) => statusBadge(row.postStatus, "Published", "Unpublished"),
    sortable: true,
  },
];

export const PublisherColumns = [
  {
    name: "Logo",
    selector: (row) => (
      <img
        src={imageUrl(
          row.photo ? `uploads/publishersphoto/${row.photo}` : null,
          "/default/user.png",
        )}
        alt={row.en_publication}
        className="w-10 h-10 rounded object-cover"
      />
    ),
  },

  {
    name: "English Name",
    selector: (row) => row.en_publication,
    sortable: true,
  },

  {
    name: "বাংলা নাম",
    selector: (row) => row.bn_publication,
    sortable: true,
  },

  {
    name: "Publisher Code",
    selector: (row) => row.publisherSlug,
    sortable: true,
  },

  {
    name: "BM Discount",
    selector: (row) => `${row.bm_discount}%`,
    sortable: true,
  },

  {
    name: "RE Discount",
    selector: (row) => `${row.re_discount}%`,
    sortable: true,
  },

  {
    name: "PRE Discount",
    selector: (row) => `${row.pre_discount}%`,
    sortable: true,
  },

  {
    name: "Status",
    selector: (row) =>
      statusBadge(row.status, "Published", "Unpublished", "secondary"),
    sortable: true,
  },
];

export const AdministratorColumns = [
  {
    name: "Profile",
    selector: (row) => (
      <img
        src={imageUrl(
          row.img ? `uploads/${row.img}` : null,
          `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/default/user.png`,
        )}
        alt={row.fullname}
        className="w-10 h-10 rounded object-cover"
      />
    ),
  },

  {
    name: "Fullname",
    selector: (row) => row.fullname,
    sortable: true,
  },

  {
    name: "Username",
    selector: (row) => row.username,
    sortable: true,
  },

  {
    name: "Email",
    selector: (row) => row.email,
    sortable: true,
  },

  {
    name: "Phone",
    selector: (row) => row.phone,
    sortable: true,
  },

  {
    name: "Role",
    selector: (row) => row.role?.name,
    sortable: true,
  },
];

export const Slidercolumns = [
  {
    name: "Slider",
    selector: (row) => (
      <img
        src={imageUrl(
          row.imgurl ? `uploads/${row.imgurl}` : null,
          `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/default/user.png`,
        )}
        alt={row.fullname}
        className="w-auto h-10 rounded object-cover"
      />
    ),
  },

  {
    name: "Title",
    selector: (row) => row.slidertitle,
    sortable: true,
  },

  {
    name: "Slider Status",
    cell: (row) => statusBadge(row.sliderStatus, "Active", "Inactive"),
    sortable: true,
  },
];

export const Subscribercolumns = [
  {
    name: "Email",
    selector: (row) => row.email,
    sortable: true,
  },
  {
    name: "Status",
    cell: (row) => statusBadge(row.status, "Active", "Inactive"),
    sortable: true,
  },
];

export const PageColumns = [
  {
    name: "Thumbnail",
    sortable: false,

    cell: (row) => (
      <img
        src={imageUrl(
          row.image ? `uploads/${row.image}` : null,
          "/default/default-blog.png",
        )}
        alt={row?.title}
        className="h-14 w-20 rounded object-cover"
      />
    ),
  },

  {
    name: "Title",
    selector: (row) => row.title,
    sortable: true,
    wrap: true,
  },

  {
    name: "URL",
    selector: (row) => row.url,
    sortable: true,
    wrap: true,
  },

  {
    name: "Template",
    selector: (row) => row.template || "-",
    sortable: true,
  },

  {
    name: "Excerpt",
    selector: (row) => row.excerpt || "-",
    sortable: false,
    wrap: true,
    grow: 2,
  },

  {
    name: "Status",
    cell: (row) => statusBadge(row.status, "Published", "Unpublished"),
    sortable: true,
  },
];
