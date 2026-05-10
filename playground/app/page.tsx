"use client";

import { useMemo, useState } from "react";

import { LensForm } from "@/components/lens-form";
import { PresetPicker } from "@/components/preset-picker";
import { PromptPreview } from "@/components/prompt-preview";
import { StackPicker } from "@/components/stack-picker";
import { buildPrompt } from "@/lib/build-prompt";
import { applyPreset, getPreset, type LensFields, type PresetId } from "@/lib/presets";
import { getStack, type StackId } from "@/lib/stacks";

const EMPTY_FIELDS: LensFields = {
  goal: "",
  layout: "",
  constraints: "",
  editPass: "",
};

export default function Page() {
  const [stackId, setStackId] = useState<StackId>("nextjs-shadcn");
  const [presetId, setPresetId] = useState<PresetId | null>(null);
  const [fields, setFields] = useState<LensFields>(() => ({
    ...EMPTY_FIELDS,
    constraints: getStack("nextjs-shadcn").defaultConstraints,
  }));

  const stack = getStack(stackId);

  const prompt = useMemo(() => buildPrompt(stack, fields), [stack, fields]);

  function onStackChange(next: StackId) {
    setStackId(next);
    const nextStack = getStack(next);
    // Replace constraints with the new stack's defaults; keep the rest.
    setFields((prev) => ({
      ...prev,
      constraints: nextStack.defaultConstraints,
    }));
    if (presetId) {
      // Reapply preset over the new constraints so per-stack overrides take effect.
      const preset = getPreset(presetId);
      const applied = applyPreset(preset, next);
      setFields((prev) => ({
        ...prev,
        constraints: nextStack.defaultConstraints,
        ...applied,
      }));
    }
  }

  function onPresetChange(next: PresetId) {
    setPresetId(next);
    const preset = getPreset(next);
    const applied = applyPreset(preset, stackId);
    setFields((prev) => ({ ...prev, ...applied }));
  }

  function onReset() {
    setPresetId(null);
    setFields({
      ...EMPTY_FIELDS,
      constraints: stack.defaultConstraints,
    });
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <div className="flex items-baseline gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              lens-prompt-kit
            </h1>
            <span className="text-sm text-neutral-500 dark:text-neutral-400">
              playground
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
            Compose a LENS prompt — Layout first, Edit in layers, Nail the
            constraints, State the goal — then copy it into Claude Code or your
            agent of choice.
          </p>
        </header>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap gap-6">
            <StackPicker value={stackId} onChange={onStackChange} />
            <PresetPicker value={presetId} onChange={onPresetChange} />
          </div>
          <button
            type="button"
            onClick={onReset}
            className="rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
          >
            Reset fields
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section
            aria-label="LENS form"
            className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
          >
            <LensForm fields={fields} onChange={setFields} />
          </section>

          <section aria-label="Prompt preview" className="lg:sticky lg:top-6 lg:self-start">
            <PromptPreview prompt={prompt} />
            <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
              Tip: the four sections are the LENS framework. Replace any{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-[11px] dark:bg-neutral-800">
                &lt;fill this in&gt;
              </code>{" "}
              placeholders before sending.
            </p>
          </section>
        </div>

        <footer className="mt-12 border-t border-neutral-200 pt-6 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          Part of{" "}
          <a
            href="https://github.com/buzzwin/lens-prompt-kit"
            className="underline hover:text-neutral-700 dark:hover:text-neutral-200"
          >
            lens-prompt-kit
          </a>
          . MIT licensed.
        </footer>
      </div>
    </main>
  );
}
