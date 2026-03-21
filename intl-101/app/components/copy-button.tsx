"use client";

import { useState, useCallback } from "react";

interface CopyButtonProps {
  text: string;
  className?: string;
}

export default function CopyButton({ text, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback silently
    }
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className={`rounded-lg border border-border bg-zinc-800 px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
        copied
          ? "border-output/50 text-output"
          : "text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
      } ${className}`}
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}
