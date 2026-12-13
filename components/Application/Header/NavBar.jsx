import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { HederSkeleton } from "../loader/HeaderSkeleton";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const NavBar = ({ onClose }) => {
  const { data, isPending } = useQuery({
    queryKey: ["menus"],
    queryFn: async () => {
      const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/menus?status=true`,
      );
      return data;
    },
  });

  return (
    <div className="lg:contener lg:flex lg:justify-center items-center py-1">
      {isPending ? (
        <HederSkeleton />
      ) : (
        <NavigationMenu viewport={false}>
          <NavigationMenuList
            className={
              "mt-5 w-full flex-col px-4 lg:mt-0 lg:w-auto lg:flex-row lg:px-0"
            }
          >
            {data?.data?.map((menu, index) => (
              <NavigationMenuItem key={index} className="relative w-full ">
                {menu?.children?.length > 0 ? (
                  <>
                    <NavigationMenuTrigger
                      className={
                        "border lg:border-0 w-full lg:w-auto justify-between text-left text-lg text-[#131045] font-medium px-4 py-2 text-nowrap  bg-transparent"
                      }
                    >
                      {menu.item}
                    </NavigationMenuTrigger>

                    <NavigationMenuContent className="w-full lg:w-auto">
                      <div className="max-h-100 overflow-auto no-scrollbar">
                        {menu.children.map((child, idx) => (
                          <NavigationMenuLink
                            onClick={onClose}
                            key={idx}
                            asChild
                          >
                            <Link
                              className="whitespace-nowrap block px-4 py-2 text-md text-[#131045]"
                              href={`/${child.route}`}
                            >
                              {child.item}
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink
                    onClick={onClose}
                    className={
                      "border lg:border-0 w-full lg:w-auto text-left lg:text-center text-lg text-[#131045] font-medium px-4 py-2 text-nowrap"
                    }
                    asChild
                  >
                    <Link href={menu.route}>{menu.item}</Link>
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      )}
    </div>
  );
};
