import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Link from "next/link";

export const FollowUs = ({ facebook, instagram, youtube, twitter }) => {
  return (
    <div className="mt-5 lg:mt-6">
      <p className="mb-3 text-lg font-semibold text-[#131045] lg:mb-6">Follow Us</p>
      <div className="flex gap-3">
        {[
          {
            href: facebook,
            Icon: <Facebook color="#1877F2" />,
          },
          {
            href: twitter,
            Icon: <Twitter color="#1DA1F2" />,
          },
          {
            href: instagram,
            Icon: <Instagram color="#E4405F" />,
          },
          {
            href: youtube,
            Icon: <Youtube color="#FF0000" />,
          },
        ]
          .filter((item) => item.href)
          .map(({ href, Icon }, i) => (
            <Link
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex size-12 items-center justify-center rounded-[5px] border border-[#F0F0F0]
                       transition-all duration-300 hover:bg-[#eba29d] hover:text-white lg:size-15`}
            >
              {Icon}
            </Link>
          ))}
      </div>
    </div>
  );
};
