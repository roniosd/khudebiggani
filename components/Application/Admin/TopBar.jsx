"use client";
import SwitchMood from "./SwitchMood";
import UserDropDown from "./UserDropDown";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import SearchComponent from "./SearchComponent";
import Image from "next/image";
import Link from "next/link";
import { ADMIN_DASHBORD } from "@/routes/AdminPanelRoute";

function TopBar({ fors }) {
  const { toggleSidebar } = useSidebar();
  return (
    <div className="fixed top-0 left-0 bg-white border shadow dark:bg-card w-full flex items-center justify-between pr-10 z-10">
      <div className={"flex  gap-5 h-20 items-center"}>
        <Link
          href={ADMIN_DASHBORD}
          className="flex justify-between items-center pl-4"
        >
          <Image
            src="/logo2.png"
            alt="Logo black"
            width={100}
            height={100}
            className="block dark:hidden h-auto w-auto"
          />

          <Image
            src={"/default/bookmark.png"}
            alt="Logo white"
            width={300}
            height={100}
            className="hidden dark:block h-auto w-full"
          />
        </Link>
      </div>

      <div className="flex gap-3 items-center">
        <Button variant={"outline"} className={"hidden lg:block"}>
          <Link href={"/"} target="_blank">
            Go To Website
          </Link>
        </Button>

        <SearchComponent />
        <SwitchMood />
        <UserDropDown fors={fors} />
        <Button onClick={toggleSidebar} className={"lg:hidden"}>
          <Menu />
        </Button>
      </div>
    </div>
  );
}

export default TopBar;
