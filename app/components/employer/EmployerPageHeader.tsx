import Link from "next/link";

export function EmployerPageHeader() {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#121712] md:text-4xl">
          Job Listings
        </h1>
        <p className="max-w-xl text-base font-normal text-[#678369]">
          Manage your open positions, track applicants, and boost your job
          visibility across Montenegro.
        </p>
      </div>
      <Link
        href="/employer/post-job"
        className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#134e17] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#134e17]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0e3a11] hover:shadow-[#134e17]/40 active:translate-y-0"
      >
        <span className="material-symbols-outlined text-lg">add</span>
        <span>Post a New Job</span>
      </Link>
    </div>
  );
}
