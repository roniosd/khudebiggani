"use client";

import axios from "axios";
import { useEffect } from "react";
import { Ban, Check, PackageCheck } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { useFormMutation } from "@/hooks/useFormMutation";
import { cn, deliBg } from "@/lib/utils";
import { CardLayout } from "./CardLayout";
import { PaymentStatusChange } from "./PaymentStatusChange";

const steps = ["Pending", "ReadyToShip", "Shipped", "Delivered"];
const label = (text = "") => text.replace(/([A-Z])/g, " $1").trim();
const post = (url) => async (values) => (await axios.post(url, values)).data;

export const StatusManagement = ({ data }) => {
  const queryClient = useQueryClient();
  const orderId = data?._id;
  const currentStatus = data?.deliverystatus;
  const currentStep = steps.indexOf(currentStatus);
  const order = useFormMutation(post("/api/order/edit"));

  useEffect(() => {
    if (!order.isSuccess) return;
    queryClient.invalidateQueries({ queryKey: ["orders"] });
    queryClient.invalidateQueries({ queryKey: ["order", orderId] });
  }, [order.isSuccess, orderId, queryClient]);

  const confirm = (message, action) => window.confirm(message) && action();
  const changeStatus = (deliverystatus) =>
    confirm(`Change order status to "${label(deliverystatus)}"?`, () =>
      order.mutate({ id: orderId, deliverystatus }),
    );

  return (
    <div className="grid gap-4 lg:grid-cols-5">
      <div className="lg:col-span-4">
        <CardLayout
          title="Order Status"
          subtitle={
            <span
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium text-white",
                deliBg[currentStatus],
              )}
            >
              {label(currentStatus)}
            </span>
          }
        >
          <div className="grid gap-3 md:grid-cols-4">
            {steps.map((status, index) => {
              const done = index < currentStep;
              const active = index === currentStep;
              const locked =
                currentStep < 0 ||
                order.isPending ||
                active ||
                done ||
                index > currentStep + 1;

              return (
                <button
                  key={status}
                  type="button"
                  disabled={locked}
                  onClick={() => changeStatus(status)}
                  className={cn(
                    "rounded-lg border p-4 text-left transition hover:border-primary",
                    active && "border-primary bg-primary/5",
                    done && "border-green-500 bg-green-50 text-green-700",
                    locked && !active && !done && "cursor-not-allowed opacity-50",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-10 place-items-center rounded-full bg-muted",
                        active && "bg-primary text-primary-foreground",
                        done && "bg-green-600 text-white",
                      )}
                    >
                      {done ? <Check size={18} /> : <PackageCheck size={18} />}
                    </span>

                    <div>
                      <p className="font-semibold">{label(status)}</p>
                      <p className="text-xs text-muted-foreground">
                        {done ? "Completed" : active ? "Current" : "Next step"}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {!["Cancel", "Delivered", "Shipped"].includes(currentStatus) && (
            <div className="flex justify-end">
              <Button
                variant="destructive"
                disabled={order.isPending}
                onClick={() => changeStatus("Cancel")}
              >
                <Ban className="mr-2 size-4" />
                Cancel Order
              </Button>
            </div>
          )}
        </CardLayout>
      </div>

      <PaymentStatusChange data={data} />
    </div>
  );
};
