import Select from "@/components/Global/SearchSelect";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Minus, Search, X } from "lucide-react";
import { sectionTitleClass } from "./createOrderConfig";
import Image from "next/image";
import { QuantityStepper } from "@/components/Global/QuantityStepper";

export const BooksSelection = ({
  booksOption,
  form,
  handleQtyChange,
  handleRemoveBook,
  quantities,
  selectedBookIds,
  selectedBooks,
  isLoading,
}) => (
  <Card>
    <div className={sectionTitleClass}>
      <BookOpen className="text-[#6D28F9]" size={24} />
      Books Selection
    </div>
    <div className="space-y-6">
      <BookSearch {...{ isLoading, booksOption, form, selectedBookIds }} />

      {selectedBooks.length === 0 ? (
        <BooksEmptyState />
      ) : (
        <BooksTable
          handleQtyChange={handleQtyChange}
          handleRemoveBook={handleRemoveBook}
          quantities={quantities}
          selectedBooks={selectedBooks}
        />
      )}
    </div>
  </Card>
);

const BookSearch = ({ booksOption, form, selectedBookIds, isLoading }) => (
  <div>
    <Select
      pending={isLoading}
      contentclass={"w-full"}
      value={selectedBookIds}
      onChange={(value) =>
        form.setValue("orderbooks", value, { shouldValidate: true })
      }
      options={booksOption || []}
      isMulti
      searchholder="Search books..."
    />
  </div>
);
const BooksEmptyState = () => (
  <div className="flex min-h-85 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 text-center transition-colors dark:border-slate-700">
    <div className="flex size-20 items-center justify-center rounded-3xl bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
      <BookOpen size={36} />
    </div>

    <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-slate-100">
      No books added yet
    </h3>

    <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
      Search and select books to add to this order
    </p>
  </div>
);
const BooksTable = ({
  handleQtyChange,
  handleRemoveBook,
  quantities,
  selectedBooks,
}) => (
  <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
    <table className="w-full border-collapse">
      <thead className="bg-slate-50 dark:bg-slate-900/50">
        <tr>
          {["#", "Book Name", "Unit Price", "Quantity", "Total", "Action"].map(
            (heading) => (
              <th
                key={heading}
                className={`px-5 py-4 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 ${
                  heading === "#" ? "w-8 text-left" : ""
                } ${
                  ["Unit Price", "Total", "Action"].includes(heading)
                    ? "text-right"
                    : ""
                } ${heading === "Quantity" ? "text-center" : ""}`}
              >
                {heading}
              </th>
            ),
          )}
        </tr>
      </thead>

      <tbody>
        {selectedBooks.map((book, index) => (
          <BookRow
            key={book._id}
            book={book}
            index={index}
            qty={quantities[book._id] || 1}
            handleQtyChange={handleQtyChange}
            handleRemoveBook={handleRemoveBook}
          />
        ))}
      </tbody>
    </table>
  </div>
);

const BookRow = ({ book, handleQtyChange, handleRemoveBook, index, qty }) => {
  const rowTotal = qty * Number(book.salePrice || 0);

  return (
    <tr className="border-t border-slate-200 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/50">
      <td className="px-5 py-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
        {index + 1}
      </td>

      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          {book.cover ? (
            <Image
              width={100}
              height={200}
              alt={book.nameInBangla}
              className="w-10 rounded-md border border-slate-200 object-cover dark:border-slate-700"
              src={`${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}/uploads/${book.publisherId}/${book.cover}`}
            />
          ) : (
            <div className="flex size-12 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400">
              <BookOpen size={22} />
            </div>
          )}

          <div>
            <p className="text-xs text-nowrap font-bold text-slate-900 dark:text-slate-100">
              {book.nameInBangla}
            </p>
          </div>
        </div>
      </td>

      <td className="px-5 py-4 text-right text-sm font-semibold text-slate-700 dark:text-slate-300">
        Tk.{Number(book.salePrice || 0)}
      </td>

      <td className="px-5 py-4">
        <QuantityStepper
          handleDecrease={() => handleQtyChange(book._id, "decrease")}
          handleIncrease={() => handleQtyChange(book._id, "increase")}
          qty={qty}
        />
      </td>

      <td className="px-5 py-4 text-right text-sm font-bold text-slate-900 dark:text-slate-100">
        Tk.{rowTotal}
      </td>

      <td className="px-5 py-4 text-right">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => handleRemoveBook(book._id)}
          className="rounded-[10px] text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
        >
          <X size={17} />
        </Button>
      </td>
    </tr>
  );
};
