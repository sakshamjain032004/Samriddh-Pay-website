import React from "react";
import { FlaskConical } from "lucide-react";

export function DemoBadge({ className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-700 ${className}`}
      data-testid="demo-mode-badge"
    >
      <FlaskConical className="h-3.5 w-3.5" /> Demo Mode
    </span>
  );
}

export function DemoBanner({ role }) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-800 border-b border-amber-200"
      data-testid="demo-mode-banner"
    >
      <FlaskConical className="h-3.5 w-3.5" />
      <span className="font-bold uppercase tracking-wide">Demo Mode</span>
      <span className="text-amber-700">
        You are viewing a sample {role} account with fictional data for demonstration only — not real business traction.
      </span>
    </div>
  );
}
