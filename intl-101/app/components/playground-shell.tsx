"use client";

import CodeOutput from "./code-output";

interface PlaygroundShellProps {
  title: string;
  description: string;
  result: string;
  code: string;
  children: React.ReactNode;
}

export default function PlaygroundShell({
  title,
  description,
  result,
  code,
  children,
}: PlaygroundShellProps) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mt-2 text-lg text-zinc-400">{description}</p>
      </div>

      {/* Two-column layout: controls + output */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Left: Controls */}
        <div className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6">
          {children}
        </div>

        {/* Right: Output */}
        <div>
          <CodeOutput result={result} code={code} />
        </div>
      </div>
    </div>
  );
}
