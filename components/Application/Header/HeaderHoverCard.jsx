import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { UserRoute } from "@/routes/ReaderRoute";
import Image from "next/image";
import Link from "next/link";
import { Logout } from "../logout/Logout";
import { useState } from "react";

export const HeaderHoverCard = ({ auth }) => {
  const [open, setOpen] = useState(false);
  const buttonclass =
    "flex items-center gap-2 rounded-md p-2 hover:bg-muted cursor-pointer";
  return (
    <HoverCard open={open} onOpenChange={setOpen} openDelay={20}>
      <HoverCardTrigger onClick={() => setOpen(!open)}>
        <Image
          src={
            auth?.avatar ||
            `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/user.png`
          }
          alt={auth?.name || "Profile"}
          width={48}
          height={48}
          className="size-12 rounded-sm border object-cover cursor-pointer"
        />
      </HoverCardTrigger>

      <HoverCardContent align="end" className="w-full lg:w-80 lg:p-0">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Image
              src={
                auth?.avatar ||
                `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/user.png`
              }
              alt={auth?.name || "Profile"}
              width={60}
              height={60}
              className="rounded-lg object-cover"
            />

            <div>
              <h4 className="font-semibold">{auth?.name || "Reader"}</h4>

              <p className="text-sm text-muted-foreground">{auth?.email}</p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {UserRoute.map(
              ({ path, icon, label }, index) =>
                label && (
                  <Link key={index} href={path} className={buttonclass}>
                    <span className="text-amber-500 text-lg">{icon}</span>
                    <span>{label}</span>
                  </Link>
                ),
            )}
            <Logout
              className={`w-full text-red-700 ${buttonclass}`}
              iconclass="text-red-500 text-lg"
            />
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
};
