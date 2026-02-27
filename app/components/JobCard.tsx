import Image from "next/image";
import Link from "next/link";

export type JobCardProps = {
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  salary: string;
  workType: string;
  employmentType: "Full Time" | "Contract" | "Part Time";
  postedAt: string;
  slug?: string;
};

export function JobCard({
  title,
  company,
  companyLogo,
  location,
  salary,
  workType,
  employmentType,
  postedAt,
  slug = "#",
}: JobCardProps) {
  const isContract = employmentType === "Contract";

  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-[#134e17]/20 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="flex size-12 items-center justify-center rounded-xl border border-gray-100 bg-gray-50 p-2">
            {companyLogo ? (
              <Image
                src={companyLogo}
                alt=""
                width={48}
                height={48}
                className="rounded-lg object-contain"
              />
            ) : (
              <span className="material-symbols-outlined text-2xl text-gray-400">
                business
              </span>
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#121712] transition-colors group-hover:text-[#134e17]">
              {title}
            </h3>
            <p className="text-sm font-medium text-[#678369]">{company}</p>
          </div>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            isContract
              ? "bg-blue-50 text-blue-600"
              : "bg-[#dcfce7] text-[#134e17]"
          }`}
        >
          {employmentType}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#f6f8f6] px-3 py-1 text-xs font-medium text-[#678369]">
          <span className="material-symbols-outlined text-[14px]">
            location_on
          </span>
          {location}
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#f6f8f6] px-3 py-1 text-xs font-medium text-[#678369]">
          <span className="material-symbols-outlined text-[14px]">
            payments
          </span>
          {salary}
        </span>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[#f6f8f6] px-3 py-1 text-xs font-medium text-[#678369]">
          <span className="material-symbols-outlined text-[14px]">schedule</span>
          {workType}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-4">
        <span className="text-xs text-[#678369]">{postedAt}</span>
        <Link
          href={slug}
          className="text-sm font-bold text-[#121712] transition-colors hover:text-[#134e17]"
        >
          Apply Now
        </Link>
      </div>
    </article>
  );
}
