"use client";
import React from "react";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import PublisherCard from "../Website/publication/PublicationCard";
import Link from "next/link";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { PublisherRoute } from "@/routes/PublisherRoute";

function PublisherSidebar() {
  const pathname = usePathname();
  const { open, setOpen } = useSidebar();
  const auth = useSelector((store) => store.authStore.publisherauth);

  return (
    <Sidebar collapsible="icon" className="border-r fixed top-4 left-0">
      <div className="pt-24 px-3">
        {open && (
          <SidebarHeader className="border-b">
            <PublisherCard
              {...auth}
              bn_publication={auth?.name}
              photo={auth?.avatar}
              isAdmin
            />
          </SidebarHeader>
        )}
        <button
          className="absolute -right-5 top-20 z-100"
          onClick={() => setOpen(!open)}
        >
          {open ? <PanelLeftClose size={30} /> : <PanelLeftOpen size={30} />}
        </button>
        <SidebarContent>
          <SidebarMenu>
            {PublisherRoute.map((item) => {
              const Icon = item.icon;
              const active = pathname.startsWith(item.href);

              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={active}
                    tooltip={item.title}
                  >
                    <Link href={item.href}>
                      <Icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarContent>
      </div>
    </Sidebar>
  );
}

export default PublisherSidebar;
