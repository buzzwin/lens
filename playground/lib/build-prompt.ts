import type { LensFields } from "./presets";
import type { Stack } from "./stacks";

const PLACEHOLDER = "<fill this in>";

function section(title: string, body: string): string {
  const trimmed = body.trim();
  return `${title}:\n${trimmed.length > 0 ? trimmed : PLACEHOLDER}`;
}

export function buildPrompt(stack: Stack, fields: LensFields): string {
  const header = `# LENS prompt — ${stack.label}\n`;
  const parts = [
    section("Goal", fields.goal),
    section("Layout", fields.layout),
    section("Constraints", fields.constraints),
    section("Edit pass", fields.editPass),
  ];
  return `${header}\n${parts.join("\n\n")}\n`;
}
