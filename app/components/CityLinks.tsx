import Link from "next/link";

const links = [
  "Jobs in Podgorica",
  "Jobs in Budva",
  "Jobs in Tivat",
  "Remote Jobs Montenegro",
  "Software Developer Jobs",
  "Marketing Jobs",
  "Sales Jobs Montenegro",
];

export function CityLinks() {
  return (
    <section className="bg-[#f6f8f6] px-6 py-16 lg:px-40">
      <div className="mx-auto max-w-7xl">
        <h3 className="mb-6 text-xl font-bold text-[#121712]">
          Popular Searches
        </h3>
        <div className="flex flex-wrap items-center gap-4 text-sm text-[#678369]">
          {links.map((label, i) => (
            <span key={label} className="flex items-center gap-4">
              <Link
                href={`/jobs?q=${encodeURIComponent(label)}`}
                className="underline decoration-1 underline-offset-4 transition-colors hover:text-[#134e17]"
              >
                {label}
              </Link>
              {i < links.length - 1 && (
                <span className="text-gray-300" aria-hidden>
                  •
                </span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
