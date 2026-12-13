"use client";

import dayjs from "dayjs";

import { useGetSingleData } from "@/hooks/useGetSingleData";
import { useGetAll } from "@/hooks/useGetAll";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { OrderDetails } from "../Order/OrderDetails";
import { ADMIN_ORDER_DETAILS } from "@/routes/AdminPanelRoute";
import { getInitials } from "@/lib/utils";

function ReaderDetails({ id }) {
  const { data } = useGetSingleData(id, "api/readers/show", "reader");
  const reader = data?.reader;
  const { data: orders } = useGetAll("reader-orders", "/api/order", {
    page: 1,
    limit: 30,
    reader: id,
  });

  const { data: blogs } = useGetAll("blog", `/api/blog`, { uid: id });

  const totalSpent =
    orders?.data?.reduce((sum, item) => sum + Number(item.amount || 0), 0) || 0;

  return (
    <div className="space-y-6">
      {/* Profile */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <Avatar className="size-24">
              <AvatarImage
                className="rounded-full size-30 object-cover"
                src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/readersMedia/${reader?._id}/${reader?.readerPhoto}`}
                alt={reader?.fullname ?? "Profile"}
              />
              <AvatarFallback className="text-2xl">
                {getInitials(reader?.fullname)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex flex-wrap gap-2 items-center">
                <h1 className="text-3xl font-bold">{reader?.fullname}</h1>

                <Badge
                  variant={reader?.status === 1 ? "default" : "destructive"}
                >
                  {reader?.status === 1 ? "Active" : "Inactive"}
                </Badge>
              </div>

              <p className="text-muted-foreground">@{reader?.username}</p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p>{reader?.email}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p>{reader?.phone}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Alternative Phone
                  </p>
                  <p>{reader?.altPhone}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">Joined</p>
                  <p>{dayjs(reader?.createdAt).format("DD MMM YYYY")}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className={"h-fit"}>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Orders</p>
            <h3 className="text-3xl font-bold">{reader?.totalOrders || 0}</h3>
          </CardContent>
        </Card>

        <Card className={"h-fit"}>
          <CardContent className="p-5 h-fit">
            <p className="text-sm text-muted-foreground">Reviews</p>
            <h3 className="text-3xl font-bold">{reader?.totalReview || 0}</h3>
          </CardContent>
        </Card>

        <Card className={"h-fit"}>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Stories</p>
            <h3 className="text-3xl font-bold">{reader?.totalStory || 0}</h3>
          </CardContent>
        </Card>

        <Card className={"h-fit"}>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Delivered</p>
            <h3 className="text-3xl font-bold">{reader?.delivered || 0}</h3>
          </CardContent>
        </Card>

        <Card className={"h-fit"}>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Total Spent</p>
            <h3 className="text-3xl font-bold">
              Tk.{totalSpent.toLocaleString()}
            </h3>
          </CardContent>
        </Card>
      </div>

      {/* Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Blog History</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {blogs?.data?.map((blog) => (
              <div key={blog._id} className="border rounded-lg p-4">
                <div className="flex flex-col lg:flex-row justify-between gap-3">
                  <div>
                    <Link
                      href={`/blog/${blog.slug}`}
                      className="font-semibold hover:text-blue-500"
                    >
                      #{blog.titleInBangla}
                    </Link>
                    <div
                      className="prose mt-3 line-clamp-4 text-justify text-base"
                      dangerouslySetInnerHTML={{ __html: blog.postdes }}
                    />

                    <p className="text-sm text-muted-foreground">
                      {dayjs(blog.createdAt).format("DD MMM YYYY hh:mm A")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="space-y-3">
            {orders?.data?.map((order) => (
              <div key={order._id} className="border rounded-lg p-4">
                <div className="flex flex-col lg:flex-row justify-between gap-3">
                  <div>
                    <Link
                      href={ADMIN_ORDER_DETAILS(order._id)}
                      className="font-semibold hover:text-blue-500"
                    >
                      #{order.orderId || order._id}
                    </Link>

                    <p className="text-sm text-muted-foreground">
                      {dayjs(order.createdAt).format("DD MMM YYYY hh:mm A")}
                    </p>
                  </div>

                  <div className="text-right">
                    <Badge>{order.deliverystatus}</Badge>

                    <p className="mt-2 font-bold">
                      Tk.{Number(order.amount).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ReaderDetails;
