"use client";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { NavLink, useLocation } from "react-router-dom";

export const MenuLink = ({ item, setActive }) => {
  const { name, route, route_type, children } = item;
  const hasChildren = children && children.length > 0;
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const routeName = location.pathname;

  const toggleDropdown = () => setOpen((prev) => !prev);

  const prefixes = {
    page: "page/",
    category: "category/",
  };

  // full route path for parent
  const fullRoute =
    route_type === "url" ? route : `/${prefixes[route_type] ?? ""}${route}`;
  const isHome = route_type === "url" && routeName === "/";
  // detect if current route matches this menu or any child
  const isActive =
    routeName === fullRoute ||
    (hasChildren &&
      children.some(
        (child) =>
          routeName === `/${prefixes[child.route_type] ?? ""}${child.route}`
      ));

  return (
    <li
      className="relative w-full lg:w-auto border-b border-gray-100 lg:border-transparent lg:group font-Hind"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {hasChildren ? (
        <>
          <button
            aria-label="Toggle Dropdown"
            type="button"
            onClick={toggleDropdown}
            className={`${
              isActive ? "text-[#8DC63F] font-semibold" : ""
            } hover:text-[#8DC63F] text-sm 2xl:text-lg transition-all items-center duration-500 ease-in-out flex justify-between w-full px-4 py-2 lg:px-1 lg:w-auto font-medium font-Hind`}
          >
            {name}
            <span
              className={`ml-1 transition-transform duration-300 ${
                open ? "rotate-180" : ""
              }`}
            >
              <IoIosArrowDown />
            </span>
          </button>
          {open && (
            <ul className="block bg-gray-50 w-full lg:absolute lg:top-full lg:left-0 lg:bg-white lg:min-w-57.5 lg:shadow-lg lg:z-50 lg:rounded-b-lg">
              {children.map((menu) => {
                const childRoute =
                  menu?.route_type === "url"
                    ? menu?.route
                    : `/${prefixes[menu.route_type] ?? ""}${menu.route}`;
                const childActive = routeName === childRoute;

                return (
                  <li
                    key={menu.id}
                    className="border-t border-gray-100 lg:border-transparent font-medium"
                  >
                    <NavLink
                      title={menu.name}
                      to={childRoute}
                      className={`block px-4 py-3 lg:py-2 text-[#303A4F] hover:bg-gray-100 hover:text-[#8DC63F] transition-colors duration-300 rounded-b-lg text-xs 2xl:text-base font-Hind ${
                        childActive ? "text-[#8DC63F]" : ""
                      }`}
                      onClick={() => {
                        setOpen(false);
                        setActive(false);
                      }}
                    >
                      {menu.name}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      ) : (
        <NavLink
          title={name}
          to={fullRoute}
          className={`${
            isHome && "text-[#8DC63F] font-semibold"
          } hover:text-[#8DC63F] text-sm transition-all duration-500 ease-in-out flex items-center px-4 py-2 lg:px-1 w-full lg:w-auto 2xl:text-lg font-medium font-Hind`}
          onClick={() => setActive(false)}
        >
          {name}
        </NavLink>
      )}
    </li>
  );
};
