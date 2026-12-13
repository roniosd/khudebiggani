"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

export function SidebarMenuItemComponent({ menu }) {
  const pathname = usePathname();

  const isActive =
    pathname === menu.url ||
    menu.submenu?.some((item) => pathname === item.url);

  return (
    <SidebarMenu>
      <Collapsible defaultOpen={isActive} className="group/collapsible">
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton
              asChild
              tooltip={menu.title}
              className={cn(
                "h-12 rounded",
                "transition-all duration-300",
                "hover:bg-primary/10",
                "hover:text-primary",
                "hover:translate-x-1",

                isActive && "bg-primary text-primary-foreground shadow-md",
              )}
            >
              <Link
                href={menu.url || "#"}
                className="flex w-full items-center gap-3"
              >
                <menu.icon className="size-5 shrink-0" />

                <span className="truncate font-medium">{menu.title}</span>

                {menu.submenu?.length > 0 && (
                  <ChevronRight
                    className={cn(
                      "ml-auto size-4 transition-transform duration-300",
                      "group-data-[state=open]/collapsible:rotate-90",
                    )}
                  />
                )}
              </Link>
            </SidebarMenuButton>
          </CollapsibleTrigger>

          {menu.submenu?.length > 0 && (
            <CollapsibleContent
              className="
                overflow-hidden
                data-[state=open]:animate-accordion-down
                data-[state=closed]:animate-accordion-up
              "
            >
              <SidebarMenuSub className="ml-4 mt-1 border-l border-border pl-3 space-y-1">
                {menu.submenu.map((submenu) => {
                  const isSubActive = pathname === submenu.url.split("?")[0];

                  return (
                    <SidebarMenuSubItem key={submenu.url}>
                      <SidebarMenuSubButton
                        asChild
                        className={cn(
                          "h-10 rounded px-5",
                          "transition-all duration-200",
                          "hover:bg-primary/10",
                          "hover:text-primary",
                          "hover:translate-x-1",

                          isSubActive &&
                            "bg-primary/10 text-primary font-medium",
                        )}
                      >
                        <Link href={submenu.url}>
                          <submenu.icon className="size-5 shrink-0" />
                          {submenu.title}
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  );
                })}
              </SidebarMenuSub>
            </CollapsibleContent>
          )}
        </SidebarMenuItem>
      </Collapsible>
    </SidebarMenu>
  );
}
