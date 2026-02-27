"use client";

import Link from "next/link";

export function EmployerHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between px-6 py-4 lg:px-10">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 text-[#134e17]">
            <div className="flex size-8 items-center justify-center text-[#134e17]">
              <span className="material-symbols-outlined text-3xl">work</span>
            </div>
            <h2 className="text-lg font-bold leading-tight tracking-tight text-[#121712]">
              Montora
            </h2>
          </Link>
          <div className="hidden h-10 min-w-40 max-w-64 flex-1 md:flex">
            <div className="flex h-full w-full flex-1 items-stretch overflow-hidden rounded-xl border border-transparent focus-within:border-[#134e17]/50 transition-colors">
              <div className="flex h-full items-center justify-center rounded-l-xl border-r-0 bg-[#dcfce7]/50 pl-4 text-[#678369]">
                <span className="material-symbols-outlined text-lg">search</span>
              </div>
              <input
                type="search"
                placeholder="Search jobs, candidates..."
                className="h-full flex-1 min-w-0 resize-none rounded-r-xl border-none bg-[#dcfce7]/50 px-4 pl-2 text-sm font-normal text-[#121712] placeholder:text-[#678369] focus:outline-none focus:ring-0"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/employer/dashboard"
              className="text-sm font-semibold text-[#121712] transition-colors hover:text-[#134e17]"
            >
              Dashboard
            </Link>
            <Link
              href="/employer/candidates"
              className="text-sm font-medium text-[#678369] transition-colors hover:text-[#134e17]"
            >
              Candidates
            </Link>
            <Link
              href="/employer/company"
              className="text-sm font-medium text-[#678369] transition-colors hover:text-[#134e17]"
            >
              Company Profile
            </Link>
            <Link
              href="/employer/settings"
              className="text-sm font-medium text-[#678369] transition-colors hover:text-[#134e17]"
            >
              Settings
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="relative text-[#678369] transition-colors hover:text-[#134e17]"
              aria-label="Notifications"
            >
              <span className="material-symbols-outlined text-2xl">
                notifications
              </span>
              <span className="absolute right-0 top-0 size-2 rounded-full border-2 border-white bg-red-500" />
            </button>
            <div className="hidden h-8 w-px bg-gray-200 sm:block" />
            <button
              type="button"
              className="size-10 flex-shrink-0 rounded-full border-2 border-gray-200 bg-cover bg-center transition-colors hover:border-[#134e17]"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBZm0O_1U0_-QvlsjPpMX9WVycl-4-V2ioHyuZtVdpAApQgfwV90e5qyQYtmfL4oLZ6MktGlKQRBcuKFfD_CGCgVICw85aW-ox2EviqE1_-h1N6_e3RAZtY7Jao9ME9yP_zQYjH3KaZks0npp55QhmiVfrB1Qdr_RwFYLJx-MiNpws-T02aUuWU_BStz60osmmlCyBRQgM0b1CHS5eXrowMK34qoDOMQBbvV0_P40EtD-vlYaGFpNnWxdAO_BA39znkcBohSVSe1iS4')`,
              }}
              aria-label="Profile"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
