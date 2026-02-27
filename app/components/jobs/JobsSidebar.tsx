"use client";

import { useState } from "react";

const JOB_TYPES = [
  { id: "full-time", label: "Full-time", count: 842 },
  { id: "part-time", label: "Part-time", count: 124 },
  { id: "contract", label: "Contract", count: 45 },
  { id: "internship", label: "Internship", count: 12 },
];

const SALARY_RANGES = [
  { id: "under-30", label: "Under €30k" },
  { id: "30-60", label: "€30k - €60k" },
  { id: "60-100", label: "€60k - €100k" },
  { id: "100-plus", label: "€100k+" },
];

const EXPERIENCE_LEVELS = [
  { id: "entry", label: "Entry Level" },
  { id: "mid", label: "Mid Level" },
  { id: "senior", label: "Senior Level" },
  { id: "director", label: "Director" },
];

export function JobsSidebar() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <aside className="w-full flex-shrink-0 space-y-8 lg:w-72">
      <button
        type="button"
        onClick={() => setFiltersOpen(!filtersOpen)}
        className="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white p-4 font-medium shadow-sm lg:hidden"
      >
        <span>Filters</span>
        <span className="material-symbols-outlined">filter_list</span>
      </button>

      <div
        className={`space-y-8 ${filtersOpen ? "block" : "hidden lg:block"}`}
      >
        {/* Job Type */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
            Job Type
          </h3>
          <div className="space-y-2">
            {JOB_TYPES.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-3 group"
              >
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded border-gray-300 text-[#134e17] focus:ring-[#134e17] focus:ring-offset-0"
                />
                <span className="text-[#121712] transition-colors group-hover:text-[#134e17]">
                  {item.label}
                </span>
                <span className="ml-auto rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                  {item.count}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Salary Range */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
            Salary Range
          </h3>
          <div className="space-y-2">
            {SALARY_RANGES.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-3 group"
              >
                <input
                  type="checkbox"
                  defaultChecked={item.id === "30-60"}
                  className="h-5 w-5 rounded border-gray-300 text-[#134e17] focus:ring-[#134e17] focus:ring-offset-0"
                />
                <span className="text-[#121712] transition-colors group-hover:text-[#134e17]">
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
            Experience
          </h3>
          <div className="space-y-2">
            {EXPERIENCE_LEVELS.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-3 group"
              >
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded border-gray-300 text-[#134e17] focus:ring-[#134e17] focus:ring-offset-0"
                />
                <span className="text-[#121712] transition-colors group-hover:text-[#134e17]">
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Job Alerts */}
        <div className="mt-8 rounded-xl border border-[#134e17]/10 bg-[#134e17]/5 p-6">
          <div className="mb-4 flex items-start gap-3">
            <div className="rounded-lg bg-white p-2 text-[#134e17] shadow-sm">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <div>
              <h4 className="font-bold text-[#121712]">Job Alerts</h4>
              <p className="mt-1 text-xs text-gray-500">
                Get the latest jobs in your inbox.
              </p>
            </div>
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="mb-3 w-full rounded-lg border border-gray-200 text-sm focus:border-[#134e17] focus:ring-[#134e17]"
          />
          <button
            type="button"
            className="w-full rounded-lg bg-[#134e17] py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0e3a11]"
          >
            Subscribe
          </button>
        </div>
      </div>
    </aside>
  );
}
