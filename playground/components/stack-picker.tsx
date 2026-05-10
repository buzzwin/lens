"use client";

import { STACKS, type StackId } from "@/lib/stacks";

export function StackPicker({
  value,
  onChange,
}: {
  value: StackId;
  onChange: (id: StackId) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
        Stack
      </div>
      <div className="flex flex-wrap gap-2">
        {STACKS.map((s) => {
          const selected = s.id === value;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onChange(s.id)}
              className={[
                "rounded-full border px-3 py-1.5 text-sm transition focus:outline-none focus:ring-2 focus:ring-neutral-400",
                selected
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800",
              ].join(" ")}
              aria-pressed={selected}
              title={s.hint}
            >
              {s.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
