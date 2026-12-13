export const InfoCard = ({ title, children }) => (
  <div className="rounded-xl border bg-white dark:bg-slate-900 p-5 shadow-sm">
    <h3 className="mb-4 text-lg font-semibold">{title}</h3>
    {children}
  </div>
);
