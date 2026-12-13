"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetAll } from "@/hooks/useGetAll";
import { Edit, Trash } from "lucide-react";
import Link from "next/link";
import { ADMIN_ROLE_EDIT } from "@/routes/AdminPanelRoute";
import { DeleteButton } from "../DeleteButton";
import { NormalTable } from "../NormalTable";
import { formatActions } from "@/lib/formate";

export const RoleTable = () => {
  const { data } = useGetAll("role", "/api/role");
  const roles = data?.data ?? [];

  return (
    <NormalTable headerlist={["Role Name", "Permissions", "Status", "Actions"]}>
      <tbody>
        {roles.length > 0 ? (
          roles.map(({ _id, name, actions = [], status }) => (
            <tr
              key={_id}
              className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
            >
              <td className="px-6 py-2 capitalize">{name}</td>
              <td className="px-6 py-2">{formatActions(actions)}</td>
              <td className="px-6 py-2">
                <Badge variant={status ? "default" : "destructive"}>
                  {status ? "Active" : "Inactive"}
                </Badge>
              </td>
              <td className="px-6 py-2">
                <div className="flex items-center gap-3">
                  <Button asChild variant="outline">
                    <Link href={ADMIN_ROLE_EDIT(_id)}>
                      <Edit color="green" />
                    </Link>
                  </Button>
                  <DeleteButton
                    icon={Trash}
                    queryKey="role"
                    apiEndPoint="/api/role/delete"
                    ids={[_id]}
                  />
                </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan={4}
              className="px-6 py-14 text-center text-sm text-slate-500 dark:text-slate-400"
            >
              No roles found
            </td>
          </tr>
        )}
      </tbody>
    </NormalTable>
  );
};
