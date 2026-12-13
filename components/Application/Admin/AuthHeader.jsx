import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export const AuthHeader = (params) => {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md dark:bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Link href={"/"}>
            <Image
              src="/logo2.png"
              width={250}
              height={150}
              alt="Site Logo"
              className="block dark:hidden h-15 w-auto object-contain"
            />

            <Image
              src={"/default/bookmark.png"}
              alt="Logo white"
              width={250}
              height={150}
              className="hidden dark:block h-15 w-auto "
            />
          </Link>
        </div>

        <Button variant="outline" className="rounded-xl border-slate-300 px-5">
          Need Help?
        </Button>
      </div>
    </header>
  );
};
