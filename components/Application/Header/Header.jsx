"use client";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import Image from "next/image";
import { CiHeart } from "react-icons/ci";
import { Badge } from "@/components/ui/badge";

import Link from "next/link";
import { NavBar } from "./NavBar";

import { CategoryDropdown } from "@/components/header/CategoryDropdown";
import { useState } from "react";
import { ArrowLeft, Menu } from "lucide-react";
import Search from "../Website/Search/SearchBar";
import { useSelector } from "react-redux";
import {
  READER_SIGNIN,
  READER_WISHLIST,
  SITE_HOME,
} from "@/routes/ReaderRoute";
import Cart from "../Website/Cart/Cart";
import { Button } from "@/components/ui/button";
import { HeaderHoverCard } from "./HeaderHoverCard";
import { usePathname, useRouter } from "next/navigation";

function Header() {
  const [open, setOpen] = useState(false);
  const auth = useSelector((store) => store.authStore.auth);
  const wishCount = useSelector((store) => store.wishStore.count);
  const router = useRouter();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-t border-[#445371]/25 bg-white shadow-sm">
      <div className="contener flex flex-wrap items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 lg:flex-nowrap lg:gap-4 lg:px-5 lg:py-3 justify-between ">
        <div className="flex gap-2 items-center">
          {pathname !== "/" && (
            <Button
              onClick={() => router.back()}
              variant={"ghost"}
              className={"lg:hidden "}
            >
              <ArrowLeft name="" />
            </Button>
          )}
          {/* Mobile menu trigger */}
          <button
            type="button"
            aria-label="মেনু খুলুন"
            onClick={() => setOpen(!open)}
            className="order-1 -ml-2 flex size-11 items-center justify-center rounded-lg text-[#14162A] transition-colors hover:bg-[#F7F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14162A]/30 lg:hidden"
          >
            <Menu size={26} />
          </button>

          {/* Logo */}
          <Link
            href={SITE_HOME}
            className="order-2 min-w-0 flex-1 lg:order-1 lg:flex-none "
          >
            <Image
              src="/logo2.png"
              width={250}
              height={150}
              alt="Site Logo"
              className="h-11 w-auto object-contain sm:h-14 lg:h-20"
            />
          </Link>
        </div>

        <div className=" relative order-4 hidden lg:flex w-full items-center rounded-lg border border-[#E1E1E1] bg-white shadow-sm transition-colors focus-within:border-[#14162A]/40 focus-within:ring-2 focus-within:ring-[#14162A]/10 lg:order-2 lg:w-auto lg:flex-1">
          <CategoryDropdown />

          <Search />
        </div>

        {/* Icons */}
        <div className="order-3 flex items-center gap-1.5 text-xl sm:gap-3 lg:order-3">
          <Link
            href={READER_WISHLIST}
            aria-label="উইশলিস্ট"
            className={
              "relative flex size-10 items-center justify-center rounded-lg border border-[#F0F0F0] transition-colors hover:border-[#14162A]/20 hover:bg-[#F7F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14162A]/30 sm:size-11 lg:size-12"
            }
          >
            <CiHeart size={20} color="#14162A" />
            {wishCount > 0 && (
              <Badge className="absolute -right-1.5 -top-1.5 min-w-5 bg-[#F04A3F] px-1.5 text-white">
                {wishCount}
              </Badge>
            )}
          </Link>

          <Cart />

          {auth ? (
            <>
              <HeaderHoverCard auth={auth} />
            </>
          ) : (
            <Link href={READER_SIGNIN}>
              <Button
                variant="outline"
                className="h-10 cursor-pointer rounded-lg px-3 text-sm font-semibold transition-colors hover:bg-[#14162A] hover:text-white sm:h-11 sm:px-5 sm:text-base hidden lg:block"
              >
                Login
              </Button>
            </Link>
          )}
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          className="block h-full w-full border-r-0 bg-white sm:max-w-sm lg:hidden"
          side="left"
        >
          <SheetHeader>
            <SheetTitle className="text-left text-xl text-[#14162A]">
              Menu
            </SheetTitle>
          </SheetHeader>
          <NavBar onClose={() => setOpen(false)} />
        </SheetContent>
      </Sheet>

      <div className="hidden lg:block">
        <NavBar />
      </div>
    </header>
  );
}

export default Header;
