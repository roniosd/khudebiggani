import { Card } from "@/components/ui/card";

export const NormalTable = ({ children, headerlist }) => {
  return (
    <Card className={'mt-5'}>
      <table className="w-full border-collapse">
        <thead className="bg-slate-50 dark:bg-slate-800">
          <tr className="border-b border-slate-200 dark:border-slate-700">
            {headerlist.map((item) => (
              <th
                key={item}
                className="whitespace-nowrap px-6 py-2 text-left text-sm font-semibold text-slate-700 dark:text-slate-200"
              >
                {item}
              </th>
            ))}
          </tr>
        </thead>
        {children}
      </table>
    </Card>
  );
};
