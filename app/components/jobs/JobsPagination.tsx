import Link from "next/link";

type JobsPaginationProps = {
  currentPage: number;
  totalPages: number;
  basePath?: string;
};

function PageLink({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
        active
          ? "z-10 bg-[#134e17] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#134e17]"
          : "text-[#121712] ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

export function JobsPagination({
  currentPage,
  totalPages,
  basePath = "/jobs",
}: JobsPaginationProps) {
  const prev = currentPage > 1 ? currentPage - 1 : null;
  const next = currentPage < totalPages ? currentPage + 1 : null;

  const pages: (number | "ellipsis")[] = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage <= 2) {
      pages.push(2, 3, "ellipsis", totalPages - 1, totalPages);
    } else if (currentPage >= totalPages - 1) {
      pages.push("ellipsis", totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push("ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages);
    }
  }

  return (
    <nav className="mt-8 flex justify-center" aria-label="Pagination">
      <div className="isolate inline-flex -space-x-px rounded-md shadow-sm ring-1 ring-gray-300">
        {prev ? (
          <Link
            href={`${basePath}?page=${prev}`}
            className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-500 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50"
          >
            <span className="sr-only">Previous</span>
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </Link>
        ) : (
          <span className="relative inline-flex cursor-not-allowed items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300">
            <span className="sr-only">Previous</span>
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </span>
        )}

        {pages.map((p, i) =>
          p === "ellipsis" ? (
            <span
              key={`ellipsis-${i}`}
              className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-500 ring-1 ring-inset ring-gray-300"
            >
              ...
            </span>
          ) : (
            <PageLink
              key={p}
              href={`${basePath}?page=${p}`}
              active={p === currentPage}
            >
              {p}
            </PageLink>
          )
        )}

        {next ? (
          <Link
            href={`${basePath}?page=${next}`}
            className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-500 ring-1 ring-inset ring-gray-300 transition-colors hover:bg-gray-50"
          >
            <span className="sr-only">Next</span>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </Link>
        ) : (
          <span className="relative inline-flex cursor-not-allowed items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300">
            <span className="sr-only">Next</span>
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </span>
        )}
      </div>
    </nav>
  );
}
