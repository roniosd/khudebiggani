// lib/rbac/resolvePermission.js

export function resolvePermission(path) {
  const parts = path.split("/").filter(Boolean);
  // ["admin", "author", "add"]

  if (parts[0] !== "admin") return null;

  const resource = parts[1];
  const action = parts[2] || "view";

  return `${resource}:${action}`;
}
