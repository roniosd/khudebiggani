import Link from "next/link";
import { Button } from "../ui/button";
import ColumnMenu from "./ColumnMenu";
import { ArrowLeft, Package2 } from "lucide-react";
import { Badge } from "../ui/badge";
import { CardTitle } from "../ui/card";

export const TableHeader = ({
  total,
  title,
  buttonIcon,
  button,
  entries,
  toggleColumn,
  showAll,
  url,
  queryKey,
}) => {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      {/* Title */}
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
          {<Package2 className="h-7 w-7" />}
        </div>

        <div>
          <div className="flex items-center gap-3">
            <CardTitle className="text-3xl font-bold">{title}</CardTitle>

            <Badge className="rounded-full px-3 py-1 text-sm font-semibold">
              {total}
            </Badge>
          </div>

          <p className="text-muted-foreground text-sm mt-1">
            Manage and track all {title.toLowerCase()} efficiently.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        {url && (
          <Button asChild>
            <Link href={url}>
              {buttonIcon}
              {button}
            </Link>
          </Button>
        )}

        <ColumnMenu
          onToggle={toggleColumn}
          onShowAll={showAll}
          {...{ queryKey, entries }}
        />
      </div>
    </div>
  );
};
