"use client";

import { CopyButton } from "./copy-button";

export function PromptPreview({ prompt }: { prompt: string }) {
  return (
    <div className="flex h-full flex-col rounded-lg border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800">
        <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
          Prompt preview
        </div>
        <CopyButton text={prompt} />
      </div>
      <pre className="flex-1 overflow-auto whitespace-pre-wrap break-words p-4 font-mono text-[13px] leading-relaxed text-neutral-800 dark:text-neutral-200">
        {prompt}
      </pre>
    </div>
  );
}
