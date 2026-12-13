"use client";

import { useRef, useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

import { AdminMenuItems } from "@/lib/AdminMenuItem";
import { SidebarMenuItemComponent } from "./sidebar-menu-item";

export function AppSidebar() {
  const { setOpen } = useSidebar();

  const [pinned, setPinned] = useState(true);

  const timerRef = useRef(null);

  const handleEnter = () => {
    if (pinned) return;

    clearTimeout(timerRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    if (pinned) return;

    timerRef.current = setTimeout(() => {
      setOpen(false);
    }, 200);
  };

  const handleToggle = () => {
    if (pinned) {
      setPinned(false);
      setOpen(false);
    } else {
      setPinned(true);
      setOpen(true);
    }
  };
  return (
    <Sidebar collapsible="icon" className="border-r fixed top-4 left-0">
      <SidebarContent
        // onMouseEnter={handleEnter}
        // onMouseLeave={handleLeave}
        className="px-3 lg:py-24  no-scrollbar"
      >
        <button
          className="absolute -right-3 top-20 z-100"
          onClick={handleToggle}
        >
          {pinned ? <PanelLeftClose size={25} /> : <PanelLeftOpen size={25} />}
        </button>

        <div className="space-y-2 mt-5">
          {AdminMenuItems.map((menu) => (
            <SidebarMenuItemComponent key={menu.title} menu={menu} />
          ))}
        </div>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}
