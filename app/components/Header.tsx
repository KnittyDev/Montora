"use client";

import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 md:px-10 lg:px-40">
      <Link href="/" className="flex items-center gap-3 text-[#121712]">
        <div className="flex size-10 items-center justify-center rounded-lg bg-[#dcfce7] text-[#134e17]">
          <span className="material-symbols-outlined text-2xl">work</span>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-[#134e17]">
          Montora
        </h2>
      </Link>
      <div className="hidden flex-1 items-center justify-end gap-8 lg:flex">
        <nav className="flex items-center gap-8">
          <Link
            href="/jobs"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-[#134e17]"
          >
            Find Jobs
          </Link>
          <Link
            href="/companies"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-[#134e17]"
          >
            Companies
          </Link>
          <Link
            href="/salaries"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-[#134e17]"
          >
            Salaries
          </Link>
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-[#134e17]"
          >
            Log In
          </Link>
        </nav>
        <Link
          href="/post-job"
          className="rounded-lg bg-[#134e17] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#0e3a11] hover:shadow-md"
        >
          Post a Job
        </Link>
      </div>
      <button
        type="button"
        className="p-2 text-gray-900 lg:hidden"
        aria-label="Open menu"
      >
        <span className="material-symbols-outlined">menu</span>
      </button>
    </header>
  );
}
