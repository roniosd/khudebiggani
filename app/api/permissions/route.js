// app/api/permissions/route.js

import { getPermissionConstants } from "@/lib/generatePermissions";

export async function GET() {
  return Response.json(getPermissionConstants());
}
