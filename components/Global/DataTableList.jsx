"use client";
import { useTheme } from "next-themes";
import { useState } from "react";
import DataTable, {
  createTheme,
  useColumnVisibility,
  useTableExport,
} from "react-data-table-component";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  ArrowLeft,
  Download,
  Edit,
  Eye,
  FileJson,
  MoreVertical,
  Package2,
  Plus,
  Search,
  Trash,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { DeleteButton } from "../Application/Admin/DeleteButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableHeader } from "./TableHeader";
import Select from "./SearchSelect";

export const DataTableList = ({
  data = [],
  columns: initialColumns,
  isPending,
  setLimit,
  limit,
  button,
  total,
  setPage,
  page,
  buttonIcon = <Plus />,
  url = null,
  title,
  editlink = null,
  expandableRowsComponent = null,
  queryKey,
  apiEndPoint = null,
  query,
  setQuery,
  showlink,
  filteroptions,
  setFilter,
  filter,
  exportData,
}) => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [toggleCleared, setToggleCleared] = useState(false);

  // called whenever a row or 'select all' is toggled
  const handleChange = ({ selectedRows }) => {
    setSelectedRows(selectedRows.map((r) => r._id));
  };

  createTheme("dark", {
    textPrimary: "#268bd2",
    textSecondary: "#2aa198",
    background: "#002b36",
  });
  const { resolvedTheme } = useTheme();

  const actionColum = {
    name: "Action",
    omit: !(apiEndPoint || editlink || showlink),
    cell: (row) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreVertical className="h-5 w-5" />
            <span className="sr-only">Open actions</span>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-44">
          {showlink && (
            <DropdownMenuItem asChild>
              <Link href={showlink(row._id)} className="cursor-pointer">
                <Eye size={16} className="mr-2 text-blue-500" />
                View
              </Link>
            </DropdownMenuItem>
          )}

          {editlink && (
            <DropdownMenuItem asChild>
              <Link href={editlink(row._id)} className="cursor-pointer">
                <Edit size={16} className="mr-2 text-emerald-500" />
                Edit
              </Link>
            </DropdownMenuItem>
          )}

          {apiEndPoint && (
            <DropdownMenuItem asChild>
              <DeleteButton
                icon={Trash}
                isButton={false}
                title={"Delete"}
                queryKey={queryKey}
                apiEndPoint={apiEndPoint}
                ids={[row._id]}
                setClear={() => {
                  setSelectedRows([]);
                  setToggleCleared(!toggleCleared);
                }}
              />
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  };
  const { columns, entries, toggleColumn, showAll } = useColumnVisibility(
    initialColumns.map((item) => ({
      ...item,
      id: item.name,
    })),
  );

  const { download } = useTableExport({ columns, rows: data });
  return (
    <Card className="rounded ">
      <CardHeader className="space-y-6">
        {/* Top Section */}
        <TableHeader
          {...{
            total,
            title,
            buttonIcon,
            button,
            entries,
            toggleColumn,
            showAll,
            url,
            queryKey,
          }}
        />

        {/* Search Section */}
        <div className="rounded-2xl border bg-card p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${title.toLowerCase()} by ID, name or anything...`}
                className="h-12 rounded-xl pl-12 pr-10"
              />

              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <XIcon className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
            {filteroptions?.length > 0 && (
              <Select
                className={"w-50"}
                value={filter}
                onChange={(value) => {
                  setFilter(value);
                  setPage(1);
                }}
                placeholder="Search By Publication"
                options={filteroptions}
              />
            )}
            {/* Export */}
            <div className="flex items-center gap-3">
              {exportData && (
                <Button
                  variant="outline"
                  className="h-12 rounded-xl"
                  onClick={() => download(`${title}.csv`, exportData)}
                >
                  <Download className="mr-2 h-4 w-4" />
                  CSV
                </Button>
              )}

              {exportData && (
                <Button
                  variant="outline"
                  className="h-12 rounded-xl"
                  onClick={() => download(`${title}.json`, exportData)}
                >
                  <FileJson className="mr-2 h-4 w-4" />
                  JSON
                </Button>
              )}
            </div>
          </div>
        </div>
        {selectedRows?.length > 0 && (
          <div className="w-full flex justify-between items-center px-5 py-2 border-t">
            <span>{selectedRows && selectedRows?.length} rows selected</span>
            {apiEndPoint && (
              <DeleteButton
                icon={Trash}
                title="Delete All"
                ids={selectedRows}
                setClear={() => {
                  setSelectedRows([]);
                  setToggleCleared(!toggleCleared);
                }}
                {...{ queryKey, apiEndPoint }}
              />
            )}
          </div>
        )}
      </CardHeader>
      <CardContent className=" overflow-x-auto border p-0">
        <div className="w-full max-w-[100vw]">
          <DataTable
            columns={[...columns, actionColum]}
            data={data}
            dense
            progressPending={isPending}
            theme={resolvedTheme === "dark" ? "crisp" : ""}
            colorMode={resolvedTheme}
            pagination
            paginationServer
            paginationTotalRows={total}
            paginationDefaultPage={page || 0}
            onChangePage={(p) => setPage(p)}
            onChangeRowsPerPage={(newLimit) => {
              setLimit(newLimit);
              setPage(1);
            }}
            highlightOnHover
            responsive
            resizable
            paginationPerPage={limit}
            paginationRowsPerPageOptions={[20, 50, 100, 500]}
            customStyles={{
              rows: {
                style: {
                  padding: "5px 0px",
                },
              },

              headRow: {
                style: {
                  fontWeight: "700",
                  textTransform: "uppercase",
                  borderBottom: `2px solid ${
                    resolvedTheme === "dark" ? "#334155" : "#cbd5e1"
                  }`,
                  backgroundColor:
                    resolvedTheme === "dark" ? "#1e293b" : "#f1f5f9",
                },
              },
            }}
            expandableRows={!!expandableRowsComponent}
            expandableRowsComponent={expandableRowsComponent}
            expandOnRowClicked={!!expandableRowsComponent}
            selectableRows
            clearSelectedRows={toggleCleared}
            onSelectedRowsChange={handleChange}
            selectableRowsHighlight
          />
        </div>
      </CardContent>
    </Card>
  );
};
