import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter } from "lucide-react";

function SortingLimit({
  limit,
  setLimit,
  sort,
  setSort,
  showFilter,
  setShowFilter,
}) {
  return (
    <div className="flex flex-wrap gap-3 items-center justify-between w-full">
      <Button
        variant="outline"
        className="cursor-pointer lg:hidden"
        onClick={() => setShowFilter(!showFilter)}
      >
        <Filter /> Filter
      </Button>

      <div className="flex gap-2 items-center">
        <span>Show</span>
        {[8, 20, 40, 50].map((item) => (
          <span
            onClick={() => setLimit(item)}
            className={`size-7 flex items-center justify-center hover:bg-[#7f22fe] hover:text-white rounded-full ${
              limit === item ? "text-white bg-[#7f22fe]" : "text-slate-950"
            }`}
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
      <Select value={sort} onValueChange={(value) => setSort(value)}>
        <SelectTrigger className="w-full lg:w-[180px]">
          <SelectValue placeholder="Sorting" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="def">Default Sorting</SelectItem>
          <SelectItem value="lowToHigh">Low to High</SelectItem>
          <SelectItem value="highToLow">High to Low</SelectItem>
          <SelectItem value="latest">Latest</SelectItem>
          <SelectItem value="oldest">Oldest</SelectItem>
          <SelectItem value="ase">Ascending</SelectItem>
          <SelectItem value="des">Descending</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

export default SortingLimit;
