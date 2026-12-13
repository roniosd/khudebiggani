"use client";

import dayjs from "dayjs";

import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

import { deliBg, getInitials, txnBg } from "@/lib/utils";
import { PaymentSummary } from "./PaymentSummary";
import { OrderedProducts } from "./OrderedProducts";
import { StatusManagement } from "./StatusManagement";
import Link from "next/link";
import { ADMIN_READER_DETAILS } from "@/routes/AdminPanelRoute";
import { InfoCard } from "./InfoCard";

export const OrderDetails = ({ data }) => {
  const { phone, address, city, state, districts } = data?.address || {};

  return (
    <div className="space-y-6 p-1 lg:p-6">
      {/* Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                #{data?.orderId || data?._id}
              </h2>

              <p className="text-sm text-muted-foreground">
                {dayjs(data?.createdAt).format("DD MMM YYYY hh:mm A")}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              Order Status:
              <Badge className={deliBg[data?.deliverystatus]}>
                {data?.deliverystatus}
              </Badge>
              Payment Status:
              <Badge className={txnBg[data?.transectionstatus]}>
                {data?.transectionstatus}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customer + Address */}
      <div className="grid gap-5 lg:grid-cols-2">
        <InfoCard title="Customer Information">
          <div className="flex items-start gap-4">
            <Avatar className="size-14">
              <AvatarFallback>{getInitials(data?.readername)}</AvatarFallback>
            </Avatar>

            <div>
              <Link
                href={ADMIN_READER_DETAILS(data?.readerId)}
                className="font-semibold hover:text-blue-400"
              >
                {data?.readername}
              </Link>

              <p>{phone}</p>

              <p className="text-muted-foreground">{data?.email}</p>
            </div>
          </div>
        </InfoCard>

        <InfoCard title="Shipping Address">
          <div className="space-y-2 text-sm">
            <p>{address}</p>
            <p>{city}</p>
            <p>{districts}</p>
            <p>{state}</p>
          </div>
        </InfoCard>
      </div>

      {/* Status Management */}

      <StatusManagement data={data} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Products */}
        <OrderedProducts data={data} />

        {/* Payment */}
        <PaymentSummary {...data} />
      </div>
    </div>
  );
};
