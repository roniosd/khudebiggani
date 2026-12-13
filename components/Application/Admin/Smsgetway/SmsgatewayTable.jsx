"use client";

import { Button } from "@/components/ui/button";
import { useGetAll } from "@/hooks/useGetAll";
import { Edit, Trash } from "lucide-react";
import { DeleteButton } from "../DeleteButton";
import Link from "next/link";
import { ADMIN_SMSGATEWAY_EDIT } from "@/routes/AdminPanelRoute";
import { NormalTable } from "../NormalTable";

export const SmsgatewayTable = () => {
  const { data } = useGetAll("smsgateway", "/api/smsgateway", {
    limit: "all",
  });

  return (
    <NormalTable
      headerlist={["Api Key", "Sender", "Username", "Password", "Actions"]}
    >
      <tbody>
        {data?.length > 0 ? (
          data
            ?.slice()
            ?.reverse()
            ?.map(({ _id, apikey, sender, username, password }) => (
              <tr
                key={_id}
                className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
              >
                {[apikey, sender, username, password]?.map((data, index) => (
                  <td key={index} className="px-6 py-5">
                    <div className="font-medium text-slate-800 dark:text-slate-200">
                      {data}
                    </div>
                  </td>
                ))}

                {/* Actions */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <Button asChild variant="outline">
                      <Link href={`${ADMIN_SMSGATEWAY_EDIT(_id)}`}>
                        <Edit color="green" />
                      </Link>
                    </Button>

                    <DeleteButton
                      icon={Trash}
                      queryKey={"smsgateway"}
                      apiEndPoint={"/api/smsgateway/delete"}
                      ids={[_id]}
                    />
                  </div>
                </td>
              </tr>
            ))
        ) : (
          <tr>
            <td
              colSpan={7}
              className="px-6 py-14 text-center text-sm text-slate-500 dark:text-slate-400"
            >
              No section found
            </td>
          </tr>
        )}
      </tbody>
    </NormalTable>
  );
};
