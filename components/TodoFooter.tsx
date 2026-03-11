"use client";

import type { FilterType } from "@/types/todo";

interface TodoFooterProps {
  remainingCount: number;
  completedCount: number;
  totalCount: number;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
}

const filters: { label: string; value: FilterType }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export function TodoFooter({
  remainingCount,
  completedCount,
  totalCount,
  filter,
  onFilterChange,
  onClearCompleted,
}: TodoFooterProps) {
  if (totalCount === 0) return null;

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-border/40 bg-muted/20 px-6 py-4">
      <p
        className="text-[14px] font-medium tracking-wide text-muted-foreground/80 flex-1"
        aria-live="polite"
      >
        <span className="font-semibold text-foreground/80">{remainingCount}</span>{" "}
        {remainingCount === 1 ? "task" : "tasks"} left
      </p>
      
      <div className="flex justify-center gap-1.5 p-1 rounded-full bg-muted/50 border border-border/50">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              filter === f.value
                ? "bg-background text-foreground shadow-[0_2px_8px_rgba(0,0,0,0.06)] scale-100"
                : "text-muted-foreground hover:text-foreground scale-95 hover:scale-100 transparent"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex-1 flex justify-end">
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="rounded-full px-3 py-1.5 text-[13px] font-medium text-muted-foreground/60 transition-colors duration-300 hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}
