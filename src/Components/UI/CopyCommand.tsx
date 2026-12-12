"use client";

import React, { useState } from "react";
import { FaCopy, FaCheck } from "react-icons/fa";

interface CopyCommandProps {
  command: string;
  className?: string;
}

// Primary-button-styled copy-to-clipboard control for a single CLI command.
// Falls back silently if the Clipboard API is unavailable (e.g. non-HTTPS
// contexts) rather than throwing.
export default function CopyCommand({ command, className = "" }: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable — nothing to fall back to, fail quietly.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn-primary px-6 py-3 font-mono ${className}`}
      aria-label={`Copy command: ${command}`}
    >
      <span aria-hidden className="text-primary-foreground/60">$</span>
      {command}
      {copied ? (
        <FaCheck className="w-3.5 h-3.5 flex-shrink-0" aria-hidden />
      ) : (
        <FaCopy className="w-3.5 h-3.5 flex-shrink-0" aria-hidden />
      )}
      <span className="sr-only" role="status">{copied ? "Copied" : ""}</span>
    </button>
  );
}
