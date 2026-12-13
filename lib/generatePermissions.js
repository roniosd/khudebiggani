// lib/generatePermissions.js

import fs from "fs";
import path from "path";

const ADMIN_PATH = path.join(process.cwd(), "app/(admin)/admin");

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

/* =========================
   WALK + BUILD OPTIONS
========================= */
function walk(dir, base = "/admin") {
  return fs.readdirSync(dir).flatMap((item) => {
    if (item.startsWith("(") || item.startsWith("_")) return [];

    const full = path.join(dir, item);
    const stat = fs.statSync(full);

    if (!stat.isDirectory()) return [];

    // dynamic route: [id] → :id
    const segment = item.startsWith("[")
      ? `:${item.slice(1, -1)}`
      : item;

    const url = `${base}/${segment}`;

    const hasPage =
      fs.existsSync(path.join(full, "page.tsx")) ||
      fs.existsSync(path.join(full, "page.jsx"));

    let result = [];

    if (hasPage) {
      const parts = url.split("/").filter(Boolean);

      const resource = parts[1]; // author
      const action =
        parts.length === 2
          ? "view"
          : parts[2] === ":id"
          ? "view"
          : parts[2];

      result.push({
        label: `${capitalize(resource)} ${capitalize(action)}`,
        value: url,
      });
    }

    return [...result, ...walk(full, url)];
  });
}

/* =========================
   EXPORT
========================= */
export function getPermissionConstants() {
  return walk(ADMIN_PATH);
}