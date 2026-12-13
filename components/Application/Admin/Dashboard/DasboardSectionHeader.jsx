import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const DasboardSectionHeader = ({
  title,
  subtitle,
  revenue,
  date,
  setDate,
  period,
  setPeriod,
  link,
  label,
}) => (
  <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-start">
    <div>
      <h2 className="text-xl font-semibold">{title}</h2>

      {subtitle && (
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      )}

      {revenue !== undefined && (
        <h3 className="mt-4 text-3xl font-bold">
          Tk.{revenue.toLocaleString()}
        </h3>
      )}
    </div>

    <div className="flex flex-wrap items-center gap-3">
      {setDate && (
        <div className="flex gap-2 items-center">
          <p>Filter By Date</p>
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-9 w-auto"
          />
        </div>
      )}

      {setPeriod && (
        <div className="flex gap-2 items-center">
          <p>Filter By Period</p>

          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="h-9 w-35">
              <SelectValue placeholder="Select period" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="week">1 Week</SelectItem>
              <SelectItem value="month">1 Month</SelectItem>
              <SelectItem value="year">1 Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {link && label && (
        <Button asChild>
          <Link href={link}>{label}</Link>
        </Button>
      )}
    </div>
  </div>
);
