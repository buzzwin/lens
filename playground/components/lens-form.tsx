"use client";

import type { LensFields } from "@/lib/presets";

interface FieldProps {
  label: string;
  letter: string;
  description: string;
  value: string;
  onChange: (next: string) => void;
  rows?: number;
  placeholder?: string;
  mono?: boolean;
}

function Field({
  label,
  letter,
  description,
  value,
  onChange,
  rows = 4,
  placeholder,
  mono,
}: FieldProps) {
  return (
    <div>
      <label className="mb-1 flex items-baseline justify-between">
        <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded bg-neutral-900 text-[11px] font-bold text-white dark:bg-neutral-100 dark:text-neutral-900">
            {letter}
          </span>
          {label}
        </span>
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          {description}
        </span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className={[
          "block w-full resize-y rounded-md border border-neutral-300 bg-white p-3 text-sm text-neutral-900 shadow-sm placeholder:text-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500",
          mono ? "font-mono text-[13px] leading-relaxed" : "",
        ].join(" ")}
      />
    </div>
  );
}

export function LensForm({
  fields,
  onChange,
}: {
  fields: LensFields;
  onChange: (next: LensFields) => void;
}) {
  function set<K extends keyof LensFields>(key: K, value: LensFields[K]) {
    onChange({ ...fields, [key]: value });
  }

  return (
    <div className="space-y-5">
      <Field
        label="Goal"
        letter="S"
        description="State the goal — user outcome, not implementation"
        value={fields.goal}
        onChange={(v) => set("goal", v)}
        rows={3}
        placeholder="A user can…"
      />
      <Field
        label="Layout"
        letter="L"
        description="Layout first — regions, hierarchy, flow"
        value={fields.layout}
        onChange={(v) => set("layout", v)}
        rows={6}
        placeholder="Top: header… Below: a 2x2 grid of cards…"
      />
      <Field
        label="Constraints"
        letter="N"
        description="Nail the constraints — stack, files, things to leave alone"
        value={fields.constraints}
        onChange={(v) => set("constraints", v)}
        rows={10}
        placeholder="Stack, versions, allowed libraries, files to edit, files off-limits…"
        mono
      />
      <Field
        label="Edit pass"
        letter="E"
        description="Edit in layers — name this pass, defer the rest"
        value={fields.editPass}
        onChange={(v) => set("editPass", v)}
        rows={3}
        placeholder="Structure only. I'll do data wiring next."
      />
    </div>
  );
}
