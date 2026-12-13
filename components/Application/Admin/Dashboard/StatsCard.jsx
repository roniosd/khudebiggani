"use client";

export function StatCard({
  title,
  value,
  icon,
  description,
  color = "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{title}</p>

          <h2 className="text-3xl font-bold">{value ?? 0}</h2>

          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>

        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
