"use client";

import { MenuSection } from "./MenuSection";

export default function MenusTabel() {
  return (
    <>
      <MenuSection type={"mainmenu,submenu"} />
      <MenuSection type={"submenuitem"} />
      <MenuSection type={"footermenu"} />
    </>
  );
}
