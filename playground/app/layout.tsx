import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "lens-prompt-kit playground",
  description:
    "Compose LENS prompts (Layout, Edit in layers, Nail constraints, State the goal) for Claude Code and similar coding agents.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
