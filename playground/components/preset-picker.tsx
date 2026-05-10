"use client";

import { PRESETS, type PresetId } from "@/lib/presets";

export function PresetPicker({
  value,
  onChange,
}: {
  value: PresetId | null;
  onChange: (id: PresetId) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
        Preset
      </div>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => {
          const selected = p.id === value;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              className={[
                "rounded-full border px-3 py-1.5 text-sm transition focus:outline-none focus:ring-2 focus:ring-neutral-400",
                selected
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-900"
                  : "border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800",
              ].join(" ")}
              aria-pressed={selected}
              title={p.description}
            >
              {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
