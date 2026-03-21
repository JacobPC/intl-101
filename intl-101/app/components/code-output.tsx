"use client";

import CopyButton from "./copy-button";

interface CodeOutputProps {
  result: string;
  code: string;
}

export default function CodeOutput({ result, code }: CodeOutputProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Formatted output */}
      <div className="rounded-2xl border border-border bg-surface p-6">
        <p className="font-mono text-3xl font-medium text-output break-words">
          {result}
        </p>
      </div>

      {/* Code block */}
      <div className="relative rounded-2xl border border-border bg-zinc-950 p-6">
        <div className="absolute right-4 top-4">
          <CopyButton text={code} />
        </div>
        <pre className="overflow-x-auto font-mono text-sm leading-relaxed text-zinc-300">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
