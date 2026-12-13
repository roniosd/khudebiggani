"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetAll } from "@/hooks/useGetAll";
import { Edit, Trash } from "lucide-react";
import { DeleteButton } from "../DeleteButton";
import Link from "next/link";
import { ADMIN_HOMESETTING_EDIT } from "@/routes/AdminPanelRoute";
import { NormalTable } from "../NormalTable";
import { useEffect, useState } from "react";
import { ReactSortable } from "react-sortablejs";
import { useQueryClient } from "@tanstack/react-query";

export const SectionTable = () => {
  const { data } = useGetAll("homepagesetting", "/api/homepagesetting");
  const [sections, setSections] = useState([]);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (data?.section) {
      setSections([...data.section]);
    }
  }, [data]);
  const classess =
    "px-6 py-2 capitalize font-medium text-slate-800 dark:text-slate-200";
  return (
    <NormalTable
      headerlist={[
        "Title",
        "Template",
        "Section Type",
        "Num of item",
        "List order",
        "Status",
        "Actions",
      ]}
    >
      <ReactSortable
        tag="tbody"
        list={sections}
        setList={async (newList) => {
          setSections(newList);

          const ids = newList.map((item) => item._id);

          const res = await fetch("/api/listorder/update", {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "homepage",
              ids,
            }),
          });
          const result = await res.json();
          if (result.success)
            queryClient.invalidateQueries(["homepagesetting"]);
        }}
        animation={200}
        ghostClass="bg-blue-100"
      >
        {sections?.length > 0 ? (
          sections
            ?.slice()
            ?.map(
              ({
                _id,
                title,
                template,
                sectiontype,
                numberofitem,
                status,
                listorder,
              }) => (
                <tr
                  key={_id}
                  className="border-b border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50 cursor-move"
                >
                  <td className={classess}>{title || "###"}</td>
                  <td className={classess}>{template || "###"}</td>
                  <td className={classess}>{sectiontype || "###"}</td>
                  <td className={classess}>{numberofitem}</td>
                  <td className={classess}>{listorder}</td>
                  <td>
                    <Badge variant={status === 1 ? "default" : "destructive"}>
                      {status === 1 ? "Active" : "Inactive"}
                    </Badge>
                  </td>
                  {/* Actions */}
                  <td className="px-6 py-2">
                    <div className="flex items-center gap-3">
                      <Button asChild variant="outline">
                        <Link href={`${ADMIN_HOMESETTING_EDIT(_id)}`}>
                          <Edit color="green" />
                        </Link>
                      </Button>

                      <DeleteButton
                        icon={Trash}
                        queryKey={"section"}
                        apiEndPoint={"/api/homepagesetting/delete"}
                        ids={[_id]}
                      />
                    </div>
                  </td>
                </tr>
              ),
            )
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
      </ReactSortable>
    </NormalTable>
  );
};
