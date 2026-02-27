"use client";

import { useState } from "react";

const LOCATION_OPTIONS = [
  { value: "", label: "Anywhere" },
  { value: "Remote", label: "Remote" },
  { value: "Andrijevica", label: "Andrijevica" },
  { value: "Bar", label: "Bar" },
  { value: "Berane", label: "Berane" },
  { value: "Bijelo Polje", label: "Bijelo Polje" },
  { value: "Budva", label: "Budva" },
  { value: "Cetinje", label: "Cetinje" },
  { value: "Danilovgrad", label: "Danilovgrad" },
  { value: "Gusinje", label: "Gusinje" },
  { value: "Herceg Novi", label: "Herceg Novi" },
  { value: "Kolašin", label: "Kolašin" },
  { value: "Kotor", label: "Kotor" },
  { value: "Mojkovac", label: "Mojkovac" },
  { value: "Nikšić", label: "Nikšić" },
  { value: "Petnjica", label: "Petnjica" },
  { value: "Plav", label: "Plav" },
  { value: "Pljevlja", label: "Pljevlja" },
  { value: "Plužine", label: "Plužine" },
  { value: "Podgorica", label: "Podgorica" },
  { value: "Rožaje", label: "Rožaje" },
  { value: "Šavnik", label: "Šavnik" },
  { value: "Tivat", label: "Tivat" },
  { value: "Tuzi", label: "Tuzi" },
  { value: "Ulcinj", label: "Ulcinj" },
  { value: "Žabljak", label: "Žabljak" },
];

const JOB_TYPE_OPTIONS = [
  { value: "", label: "All types" },
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
];

export function Hero() {
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [locationSearchQuery, setLocationSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");
  const [keywords, setKeywords] = useState("");

  const filteredLocationOptions = LOCATION_OPTIONS.filter((option) =>
    option.label.toLowerCase().includes(locationSearchQuery.trim().toLowerCase())
  );

  const selectedLocationLabel =
    LOCATION_OPTIONS.find((o) => o.value === selectedLocation)?.label ??
    "Anywhere";

  return (
    <section className="relative overflow-hidden bg-[#f6f8f6] px-6 pb-20 pt-16 lg:px-40">
      <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#134e17]/10 blur-3xl" />
      <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#134e17]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#dcfce7] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#134e17]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#134e17]" />
            #1 Job Board in Montenegro
          </div>
          <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-[#121712] md:text-5xl lg:text-6xl">
            Find your dream job in{" "}
            <span className="text-[#134e17]">Montenegro</span>
          </h1>
          <p className="max-w-2xl text-lg text-[#678369]">
            Discover the best career opportunities in Podgorica, Budva, Tivat and
            beyond. Connect with top tech companies and startups.
          </p>

          {/* Search bar - label above each field, separators, circular search button */}
          <div className="mt-2 w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-4 shadow-lg md:p-5">
            <div className="flex flex-col md:flex-row md:items-stretch">
              {/* Keywords */}
              <div className="flex flex-1 flex-col border-b border-gray-100 py-3 md:border-b-0 md:border-r md:border-gray-200 md:py-0 md:pr-4">
                <label className="mb-1.5 text-xs font-medium text-gray-500">
                  Keywords
                </label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="Job title, skills..."
                  className="w-full border-none bg-transparent text-sm font-medium text-[#121712] placeholder-gray-400 focus:outline-none focus:ring-0"
                />
              </div>

              {/* Location */}
              <div className="flex flex-1 flex-col border-b border-gray-100 py-3 md:border-b-0 md:border-r md:border-gray-200 md:py-0 md:px-4">
                <label className="mb-1.5 text-xs font-medium text-gray-500">
                  Location
                </label>
                <button
                  type="button"
                  onClick={() => setLocationModalOpen(true)}
                  className="flex w-full items-center justify-between text-left"
                  aria-label="Select location"
                >
                  <span className="text-sm font-medium text-[#121712]">
                    {selectedLocationLabel}
                  </span>
                  <span className="material-symbols-outlined text-xl text-gray-400">
                    expand_more
                  </span>
                </button>
              </div>

              {/* Job Type */}
              <div className="flex flex-1 flex-col py-3 md:py-0 md:pl-4">
                <label className="mb-1.5 text-xs font-medium text-gray-500">
                  Job Type
                </label>
                <div className="flex items-center justify-between">
                  <select
                    value={selectedJobType}
                    onChange={(e) => setSelectedJobType(e.target.value)}
                    className="min-w-0 flex-1 appearance-none border-none bg-transparent text-sm font-medium text-[#121712] focus:outline-none focus:ring-0"
                  >
                    {JOB_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.value || "all"} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined shrink-0 text-xl text-gray-400">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Search button - circular */}
              <div className="flex items-end border-t border-gray-100 pt-4 md:border-t-0 md:border-l md:border-gray-200 md:pl-4 md:pt-0 md:pb-0">
                <button
                  type="button"
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#134e17] text-white shadow-md transition-all hover:bg-[#0e3a11] hover:shadow-lg md:size-14"
                  aria-label="Search jobs"
                >
                  <span className="material-symbols-outlined text-2xl md:text-3xl">
                    search
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#678369]">
            <span className="font-medium">Popular:</span>
            <span className="cursor-pointer rounded-full border border-gray-200 bg-white px-3 py-1 transition-colors hover:border-[#134e17] hover:text-[#134e17]">
              Frontend
            </span>
            <span className="cursor-pointer rounded-full border border-gray-200 bg-white px-3 py-1 transition-colors hover:border-[#134e17] hover:text-[#134e17]">
              Sales
            </span>
            <span className="cursor-pointer rounded-full border border-gray-200 bg-white px-3 py-1 transition-colors hover:border-[#134e17] hover:text-[#134e17]">
              Marketing
            </span>
          </div>
        </div>
      </div>

      {/* Location modal */}
      {locationModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-modal-title"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              setLocationModalOpen(false);
              setLocationSearchQuery("");
            }}
            aria-label="Close"
          />
          <div className="relative w-full max-w-sm rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h3
                id="location-modal-title"
                className="text-sm font-semibold text-[#121712]"
              >
                Select location
              </h3>
              <button
                type="button"
                onClick={() => {
                  setLocationModalOpen(false);
                  setLocationSearchQuery("");
                }}
                className="rounded p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#121712]"
                aria-label="Close"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-gray-200 bg-[#f9fafb] px-3 py-2">
              <span className="material-symbols-outlined text-lg text-gray-500">
                search
              </span>
              <input
                type="text"
                value={locationSearchQuery}
                onChange={(e) => setLocationSearchQuery(e.target.value)}
                placeholder="Search city..."
                className="w-full border-none bg-transparent text-sm font-medium text-[#121712] placeholder-gray-500 focus:outline-none focus:ring-0"
                aria-label="Search location"
              />
            </div>
            <ul className="max-h-64 overflow-y-auto">
              {filteredLocationOptions.length === 0 ? (
                <li className="px-3 py-4 text-center text-sm text-gray-500">
                  No locations found
                </li>
              ) : (
                filteredLocationOptions.map((option) => {
                  const isSelected =
                    option.value === selectedLocation ||
                    (option.value === "" && selectedLocation === "");
                  return (
                    <li key={option.value || "anywhere"}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLocation(option.value);
                          setLocationModalOpen(false);
                          setLocationSearchQuery("");
                        }}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[#121712] transition-colors hover:bg-[#f6f8f6]"
                      >
                        <span
                          className={`flex size-5 shrink-0 items-center justify-center text-[#134e17] ${!isSelected ? "invisible" : ""}`}
                          aria-hidden
                        >
                          <span className="material-symbols-outlined text-lg">
                            check
                          </span>
                        </span>
                        <span
                          className={
                            isSelected ? "font-semibold" : "font-medium"
                          }
                        >
                          {option.label}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
