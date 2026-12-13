"use client";

import Link from "next/link";
import axios from "axios";
import { toast } from "react-toastify";
import { Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { getInitials } from "@/lib/utils";
import { adminLogout, publisherLogout } from "@/reducer/AuthReducer";
import {
  ADMIN_ADMINISTRATOR_EDIT,
  ADMIN_SIGNIN,
} from "@/routes/AdminPanelRoute";
import { PUBLISHER_SIGNIN } from "@/routes/PublisherRoute";

export default function UserDropDown({ fors = "book_admin_token" }) {
  const dispatch = useDispatch();
  const router = useRouter();

  const isPublisher = fors === "publisher_token";

  const auth = useSelector((state) =>
    isPublisher ? state.authStore.publisherauth : state.authStore.adminauth,
  );

  const logoutAction = isPublisher ? publisherLogout : adminLogout;
  const signinRoute = isPublisher ? PUBLISHER_SIGNIN : ADMIN_SIGNIN;

  const handleLogout = async () => {
    try {
      const { data } = await axios.post("/api/auth/logout", { token: fors });

      if (!data.success) throw new Error(data.message);

      toast.success(data.message);
      dispatch(logoutAction());
      router.push(signinRoute);
    } catch (err) {
      toast.error(err?.message || "Something went wrong.");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="cursor-pointer">
          <AvatarImage src={auth?.avatar || "https://github.com/shadcn.png"} />
          <AvatarFallback>{getInitials(auth?.name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="mt-2 w-56">
        <DropdownMenuLabel>
          <p className="font-semibold">{auth?.name}</p>
          <p className="line-clamp-1 text-sm text-muted-foreground">
            {auth?.email}
          </p>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href={ADMIN_ADMINISTRATOR_EDIT(auth?.id)}>
            Setting
            <DropdownMenuShortcut>
              <Settings className="size-4" />
            </DropdownMenuShortcut>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleLogout}>
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
