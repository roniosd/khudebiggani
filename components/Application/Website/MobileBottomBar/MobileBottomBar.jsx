"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  Home,
  LayoutGrid,
  ClipboardList,
  ShoppingBag,
  User,
  Search,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useGetAll } from "@/hooks/useGetAll";
import SiteSearch from "../Search/SearchBar";
import { READER_PROFILE, READER_SIGNIN, SITE_HOME } from "@/routes/ReaderRoute";

function NavSlot({ icon, label, active, badge = 0, href, onClick }) {
  const classes = `relative flex h-full flex-1 flex-col items-center justify-center gap-1 pt-1.5 text-[${active ? "#0D99FF" : "#7B7C7C"}] transition-colors active:scale-95`;

  const content = (
    <>
      <span
        className={`absolute top-0 h-0.5 w-8 rounded-full bg-[#0D99FF] ${active ? "opacity-100" : "opacity-0"}`}
      />
      <span className="relative flex items-center justify-center">
        {icon}
        {badge > 0 && (
          <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F04A3F] px-1 text-[10px] font-bold text-white">
            {badge > 99 ? "99+" : badge}
          </span>
        )}
      </span>
      <span className="font-Hind text-[11px] leading-none font-medium">
        {label}
      </span>
    </>
  );

  return href ? (
    <Link
      href={href}
      className={classes}
      aria-current={active ? "page" : undefined}
    >
      {content}
    </Link>
  ) : (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      aria-expanded={active}
    >
      {content}
    </button>
  );
}

export default function MobileBottomBar() {
  const pathname = usePathname();
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const cartCount = useSelector((store) => store.cartStore?.count) || 0;
  const auth = useSelector((store) => store.authStore?.auth);

  const { data: categories } = useGetAll(
    "categories",
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/category`,
    { page: 1, limit: 100, sort: "asc" },
  );

  useEffect(() => {
    setCategoryOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isHome = pathname === SITE_HOME;
  const isCart = pathname === "/cart";
  const isProfile =
    pathname?.startsWith("/reader") || pathname?.startsWith("/auth");

  const categoryList =
    categories?.data?.filter((item) => item.status === 1) ?? [];

  return (
    <>
      <nav
        aria-label="মোবাইল নেভিগেশন"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#ECEEF2] bg-white/90 shadow-[0_-6px_24px_rgba(19,16,69,0.10)] backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="relative flex h-17 items-stretch">
          <NavSlot
            href={SITE_HOME}
            label="হোম"
            active={isHome}
            icon={<Home size={21} strokeWidth={isHome ? 2.4 : 1.9} />}
          />
          <NavSlot
            onClick={() => setCategoryOpen(true)}
            label="ক্যাটাগরি"
            active={categoryOpen}
            icon={
              <LayoutGrid size={21} strokeWidth={categoryOpen ? 2.4 : 1.9} />
            }
          />
          <div className="w-16 shrink-0" />
          <NavSlot
            href="/cart"
            label="কার্ট"
            active={isCart}
            badge={cartCount}
            icon={<ShoppingBag size={21} strokeWidth={isCart ? 2.4 : 1.9} />}
          />
          <NavSlot
            href={auth ? READER_PROFILE : READER_SIGNIN}
            label={auth ? "প্রোফাইল" : "লগইন"}
            active={isProfile}
            icon={<User size={21} strokeWidth={isProfile ? 2.4 : 1.9} />}
          />

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="বই খুঁজুন"
            className="absolute -top-5 left-1/2 flex size-14 -translate-x-1/2 flex-col items-center justify-center rounded-full bg-linear-to-br from-[#FF6A07] to-[#F7A509] text-white shadow-[0_8px_20px_rgba(255,106,7,0.45)] ring-4 ring-white transition-transform active:scale-90"
          >
            <Search size={22} strokeWidth={2.3} />
          </button>
        </div>
      </nav>

      <Sheet open={categoryOpen} onOpenChange={setCategoryOpen}>
        <SheetContent
          side="bottom"
          className="max-h-[75dvh] rounded-t-3xl px-0 pb-(--mobile-nav-h) lg:hidden"
        >
          <SheetHeader className="pb-2">
            <SheetTitle className="font-Hind text-xl text-[#131045]">
              ক্যাটাগরি সমূহ
            </SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto px-4 pb-4">
            {categoryList.length === 0 ? (
              <div className="grid grid-cols-3 gap-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-24 animate-pulse rounded-2xl bg-[#F2F7FA]"
                  />
                ))}
              </div>
            ) : (
              <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {categoryList.map((cate) => (
                  <li key={cate._id}>
                    <Link
                      href={`/${cate.slug?.trim() ? cate.slug : cate._id}`}
                      className="flex h-full flex-col items-center justify-start gap-2 overflow-hidden text-center lg:gap-3"
                    >
                      {/* Icon. The circle was a flat p-5 around a size-12 glyph,
                      i.e. 88px wide inside a ~98px mobile column. */}
                      <div className="rounded-full border border-[#ECEEF2] bg-white p-3 text-gray-400 sm:p-4 lg:p-5">
                        {cate.svgIcon?.trim().startsWith("<svg") ? (
                          <div
                            className="flex size-8 items-center justify-center transition sm:size-10 lg:size-12 [&>svg]:h-full [&>svg]:w-full"
                            dangerouslySetInnerHTML={{
                              __html: cate.svgIcon,
                            }}
                          />
                        ) : (
                          <Image
                            width={100}
                            height={100}
                            src={
                              cate.svgIcon
                                ? `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${cate.svgIcon}`
                                : `/favicon.png`
                            }
                            alt={cate.nameinEnglish}
                            className="size-8 rounded-full object-cover sm:size-9 lg:size-10"
                          />
                        )}
                      </div>

                      {/* Was whitespace-nowrap + truncate, which cut most Bangla
                      category names off mid-word on a phone. */}
                      <p className="font-Hind line-clamp-2 text-xs leading-tight text-[#131045] sm:text-sm lg:text-[15px]">
                        {cate.nameinBangla}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={searchOpen} onOpenChange={setSearchOpen}>
        <SheetContent
          side="top"
          className="inset-0! h-dvh! max-h-none! w-full! max-w-none! gap-0 rounded-none border-0 px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <SheetHeader className="shrink-0 p-0 pb-4">
            <SheetTitle className="font-Hind text-xl text-[#131045]">
              বই খুঁজুন
            </SheetTitle>
          </SheetHeader>
          <div className="min-h-0 flex-1">
            <SiteSearch autoFocus />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
