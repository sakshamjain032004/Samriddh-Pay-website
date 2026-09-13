import React from "react";
import { Link } from "react-router-dom";
import { Sprout } from "lucide-react";

export function Logo({ light = false, compact = false, className = "" }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 group ${className}`} data-testid="brand-logo">
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 shadow-[0_4px_14px_rgba(79,70,229,0.35)]">
        <Sprout className="h-5 w-5 text-white" strokeWidth={2.4} />
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className={`block font-display text-[1.15rem] font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
            Samriddh<span className="text-indigo-500"> Pay</span>
          </span>
          <span className={`block text-[0.62rem] font-medium tracking-wide ${light ? "text-indigo-200" : "text-slate-400"}`}>
            Payments for a Prosperous Tomorrow
          </span>
        </span>
      )}
    </Link>
  );
}
