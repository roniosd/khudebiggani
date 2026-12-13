import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useGetAll } from "@/hooks/useGetAll";
import { MenuRow } from "./MenuRow";
import { useFormMutation } from "@/hooks/useFormMutation";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";
import ButtonWithLoading from "../../ButtonWithLoading";
import { Pagination } from "../../Pagination";
import { toast } from "react-toastify";

export const MenuSection = ({ type }) => {
  const [item, setItem] = useState("");
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data } = useGetAll("menus", "/api/menus/list", {
    type,
    page,
    limit,
  });

  const mutationFn = async (values) => {
    const { data } = await axios.post(`/api/menus/add`, values);
    return data;
  };

  const { mutate, isPending, isSuccess } = useFormMutation(mutationFn);

  useEffect(() => {
    if (isSuccess) {
      setItem("");
      queryClient.invalidateQueries(["menus"]);
    }
  }, [isSuccess]);
  return (
    <Card className={"mt-4"}>
      {/* Header */}
      <CardHeader className="border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white capitalize">
              Type : {type}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex w-full gap-3 lg:w-125">
              <Input
                placeholder={`Enter ${type} item`}
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className="h-11 border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />

              <ButtonWithLoading
                disabled={!item}
                onClick={() =>
                  item
                    ? mutate({ item, type: type?.split(",")?.[0] })
                    : toast.error("Item Is Requird!")
                }
                icon={<Plus />}
                isPending={isPending}
                title={"Add Menu"}
                type={"submit"}
                className={"w-fit"}
              />
            </div>
          </div>
        </div>
      </CardHeader>

      {/* Table */}
      <CardContent className="p-0">
        <div className="w-full overflow-x-auto">
          {/* Header */}
          <div className="w-300 lg:w-full border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="w-full grid grid-cols-[4%_14%_14%_14%_14%_14%_14%_12%] border items-center">
              {[
                "Status",
                "Name",
                "Route Type",
                "Route",
                "Menu Type",
                type === "submenuitem" ? "Parents Menu" : "Place",
                "Position",
                "Action",
              ].map((header) => (
                <div
                  key={header}
                  className="px-4 py-4  text-sm font-semibold text-slate-600 dark:text-slate-300"
                >
                  {header}
                </div>
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {data?.data?.length === 0 ? (
              <div className="flex h-32 items-center justify-center text-slate-500 dark:text-slate-400">
                No menu found
              </div>
            ) : (
              data?.data?.map((menu) => (
                <MenuRow key={menu._id} menu={menu} type={type} />
              ))
            )}
          </div>
        </div>
      </CardContent>

      {data?.totalPages > 1 && (
        <Pagination
          total={data?.total}
          {...{ page, setPage, limit }}
          totalPages={data?.totalPages}
        />
      )}
    </Card>
  );
};
