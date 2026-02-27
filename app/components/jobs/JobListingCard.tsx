import Image from "next/image";
import Link from "next/link";

export type JobListingCardProps = {
  slug?: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  salary: string;
  posted: string;
  tags: string[];
  premium?: boolean;
};

export function JobListingCard({
  slug = "#",
  title,
  company,
  companyLogo,
  location,
  salary,
  posted,
  tags,
  premium = false,
}: JobListingCardProps) {
  return (
    <Link
      href={slug}
      className={`group block rounded-xl border p-5 transition-all ${
        premium
          ? "border-[#134e17]/30 shadow-sm hover:shadow-md"
          : "border-gray-200 shadow-sm hover:border-[#134e17]/50 hover:shadow-md"
      } relative overflow-hidden bg-white`}
    >
      {premium && (
        <div className="absolute right-0 top-0 rounded-bl-lg border-b border-l border-[#134e17]/20 bg-[#dcfce7] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#134e17]">
          Premium
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-white p-2">
          {companyLogo ? (
            <Image
              src={companyLogo}
              alt=""
              width={56}
              height={56}
              className="object-contain"
            />
          ) : (
            <span className="material-symbols-outlined text-2xl text-gray-400">
              business
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div
            className={`flex justify-between items-start ${premium ? "pr-16" : ""}`}
          >
            <div>
              <h3 className="text-lg font-bold text-[#121712] transition-colors group-hover:text-[#134e17]">
                {title}
              </h3>
              <p className="mb-2 text-sm font-medium text-gray-500">
                {company} • <span className="text-gray-400">{location}</span>
              </p>
            </div>
            <div className="hidden flex-shrink-0 text-right sm:block">
              <span className="block font-bold text-[#121712]">{salary}</span>
              <span className="text-xs text-gray-500">Posted {posted}</span>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <span
                key={tag}
                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  i === 1 && (tag === "UI/UX" || tag === "Growth")
                    ? "border border-[#134e17]/10 bg-[#dcfce7] text-[#134e17]"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-4 sm:hidden">
        <span className="text-sm font-bold text-[#121712]">{salary}</span>
        <span className="text-xs text-gray-500">{posted}</span>
      </div>
    </Link>
  );
}
