import Image from "next/image";
import logo from "@/public/default/logo.png";
import Link from "next/link";
import { SITE_HOME } from "@/routes/ReaderRoute";

export const SignInHeader = ({ isSignup = false, compact = false }) => {
  const mark = (
    <>
      <Image
        className="mx-auto h-10 w-auto object-contain sm:h-12 md:h-14 dark:hidden"
        src={logo.src}
        alt="বুকমার্ক"
        width={194}
        height={84}
        priority
      />
      <Image
        src="/default/bookmark.png"
        alt="বুকমার্ক"
        width={194}
        height={84}
        className="mx-auto hidden h-10 w-auto object-contain sm:h-12 md:h-14 dark:block"
        priority
      />
    </>
  );

  if (compact) {
    /* Inside a dialog the logo must not navigate away mid-login. */
    return <div className="mb-5">{mark}</div>;
  }

  return (
    <div className="mb-6 sm:mb-7">
      <Link
        href={SITE_HOME}
        aria-label="হোম পেজে ফিরে যান"
        className="block rounded-md focus-visible:ring-[3px] focus-visible:ring-[#2864c2]/40 focus-visible:outline-none"
      >
        {mark}
      </Link>

      <h1 className="mt-5 text-center text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl dark:text-slate-100">
        {isSignup ? "আপনার একাউন্ট খুলুন" : "বুকমার্কে আপনাকে স্বাগতম"}
      </h1>

      <p className="mt-2 text-center text-sm text-slate-500 sm:text-base dark:text-slate-400">
        {isSignup
          ? "একাউন্ট খুলে পছন্দের বই অর্ডার করুন।"
          : "লগইন করে পছন্দের বই অর্ডার করুন।"}
      </p>
    </div>
  );
};
