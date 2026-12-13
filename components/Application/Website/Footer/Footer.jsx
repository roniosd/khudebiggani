import { SITE_HOME } from "@/routes/ReaderRoute";
import Image from "next/image";
import Link from "next/link";
import { Newsletter } from "./Newsletter";
import { FollowUs } from "./FollowUs";
import { BottomBar } from "./BottomBar";

const Footer = async () => {
  const menusres = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/menus/list?status=1&type=footermenu`,
  );
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/siteSetting`,
  );
  if (!res.ok || !menusres.ok) {
    throw new Error("Failed to fetch site settings");
  }

  const data = await res.json();
  const menus = await menusres.json();
  const { copyright, siteDescription } = data;

  const quickLinks = menus?.data?.filter((item) => item.place === "footer1");
  const accountLinks = menus?.data?.filter((item) => item.place === "footer2");

  return (
    <footer className="bg-white">
      {/* Main Footer */}
      <div className="contener grid grid-cols-1 gap-x-10 gap-y-8 px-4 py-8 sm:grid-cols-4 md:grid-cols-6 lg:py-7.5">
        <Link className="col-span-full" href={SITE_HOME}>
          {" "}
          <Image
            src="/logo2.png"
            width={200}
            height={150}
            alt="Site Logo"
            className="h-14 w-auto object-contain lg:h-21"
          />
        </Link>
        {/* Brand */}
        <div className="col-span-full lg:col-span-2 lg:w-auto w-full">
          <p className="mt-3 text-sm font-normal leading-relaxed text-[#11142D] sm:text-base sm:text-justify">
            {siteDescription}
          </p>

          <FollowUs {...data} />
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-3 text-lg font-semibold text-[#131045] lg:mb-6">
            জরুরি লিংক
          </h3>
          <ul className="space-y-3 text-base font-medium text-[#7B7C7C] lg:space-y-5">
            {quickLinks.map((item, index) => (
              <li key={index}>
                <Link href={item.route} className="hover:text-gray-900">
                  {item.item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="mb-3 text-lg font-semibold text-[#131045] lg:mb-6">
            কাস্টমার সেকশন
          </h3>
          <ul className="space-y-3 text-base font-medium text-[#7B7C7C] lg:space-y-5">
            {accountLinks?.map((item, index) => (
              <li key={index}>
                <Link href={item.route} className="hover:text-gray-900">
                  {item.item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <Newsletter />
      </div>

      {/* Bottom Bar */}
      <BottomBar copyright={copyright} />
    </footer>
  );
};
export default Footer;
