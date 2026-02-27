"use client";

import { useState } from "react";

const FILTERS = [
  { id: "all", label: "All Jobs" },
  { id: "active", label: "Active" },
  { id: "drafts", label: "Drafts" },
  { id: "closed", label: "Closed" },
] as const;

export function EmployerJobFilters() {
  const [activeId, setActiveId] = useState<string>("all");

  return (
    <div className="flex flex-wrap items-center gap-3 overflow-x-auto pb-2">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          type="button"
          onClick={() => setActiveId(f.id)}
          className={`flex h-10 items-center justify-center rounded-full px-5 text-sm font-medium transition-all ${
            activeId === f.id
              ? "bg-[#121712] text-white shadow-sm"
              : "border border-gray-200 bg-white text-[#678369] hover:border-[#121712] hover:text-[#121712]"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
