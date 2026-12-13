"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Columns3 } from "lucide-react";

export default function ColumnMenu({ entries = [], onToggle }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 rounded-xl">
          <Columns3 className="h-4 w-4" />
          Columns
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-72 rounded-xl">
        <ScrollArea className="max-h-80">
          {entries.map((entry, index) => (
            <DropdownMenuCheckboxItem
              key={index}
              onSelect={(e) => e.preventDefault()}
              checked={entry.visible}
              onCheckedChange={() => onToggle(entry.column.id)}
            >
              {entry.column.name}
            </DropdownMenuCheckboxItem>
          ))}
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
