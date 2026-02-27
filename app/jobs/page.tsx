"use client";

import { useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { JobsPageHeader } from "../components/jobs/JobsPageHeader";
import { JobsSidebar } from "../components/jobs/JobsSidebar";
import { JobListingCard } from "../components/jobs/JobListingCard";
import { JobsSortBar } from "../components/jobs/JobsSortBar";
import { JobsPagination } from "../components/jobs/JobsPagination";

const MOCK_JOBS = [
  {
    slug: "/jobs/1",
    title: "Senior Product Designer",
    company: "Shopify",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxtXB8LE4s3Vnj3Ku7VgXiUSGJWFpfBU3ya6NvP_3i5zLFvyfN2v4bbHS84LmdugwpyG2rSzZYC9lTlkjBll-1s0lDK3OVPFQX7jCNL_zSnkPzYTsRX4efy7k8zFrfk6isFDVTSijVo_H141MNDlFEfdY6W3vzfrOqUXnrnzgxJHspQO_nfT6ovn6K1iIdwVdzdvpHnWsLQ0-Bi9x-N1nl3qOvsrGfIzgRv8Ivq_fAM6q5DAs5Z9S0U3DC--z5N1H4WygBBdbZwXwz",
    location: "Remote",
    salary: "€75k - €95k",
    posted: "2h ago",
    tags: ["Full-time", "UI/UX", "Senior"],
    premium: true,
  },
  {
    slug: "/jobs/2",
    title: "Frontend Engineer (React)",
    company: "Slack",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWBp679H3uPLLh4CZd7rvujDwNYvjJP2r8X3bGk6D6ldZIYRYT5hZAIdyhY8gP7QSGJvlkxHyYCm1FDqE1tgxSziSvVoHp6B9TdZQZL-0fGZSZ3ROR2k5meMV14uI2j7HdH5J3RdyKfZEDAC7UgZ8rgoXUxiu01bhqKcgCSGIWSrmRO1hTz2c5D9JHi3eQ59RJ8cBINNH0wNC_qkQb2GjJXa-n8aKcqE1jvFSHuCKLZuRFzx22q0B9UzqkM_w5usnGVcpo2VILABns",
    location: "Podgorica, Montenegro",
    salary: "€45k - €65k",
    posted: "5h ago",
    tags: ["Engineering", "Mid-level"],
    premium: false,
  },
  {
    slug: "/jobs/3",
    title: "Marketing Manager",
    company: "Linear",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJGdN_HDP4Q-UYYeTykhft-HKRmI7ybQ8FUrx-LqRdr6099k4gXU8EK4y4tO9rSK6bCNYrSCRSE8QBkONM0oZdVOZzgUtAf_Wr8Mo3cZeYOFcFArzUlDHTLSfC2qpK2Iz7o4XqBBGbEg762F4fdMCEnIcPrbELgNxHPHsUSgDT7XwbtwSySwY16nUjrg7mPZMI5EKFakD6J8lsjPRyeB5CcyJlqnY0NGhDGxRhKugRWlnnUuug6O3nOSZlBoEuTIKX5OxOAOYy7LHm",
    location: "Remote (EU)",
    salary: "€50k - €70k",
    posted: "1d ago",
    tags: ["Marketing", "Growth"],
    premium: true,
  },
  {
    slug: "/jobs/4",
    title: "Customer Success Specialist",
    company: "Notion",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbkc8X-HF_vFwMWKkh9bPUk13ki_zPduPCQq_GqItkN6AllTbQMVE5TdLE0DMYQ7x5spAD3O0B1l-bfom9LAob7BMft2L7DUb40QLzxJn9v_gyN6CHI1_94_J2tYOgVS8ipU5fyFldiD_m5FhztZDlbAKoun2uIu2oOdFFZeOXpe1mbo-0pXVr8D6vXg9yeHwlPuyrcrBZsm5of3-y6QjqS2HzCf34yMHOOrIqZhhYFqHEW_JVP2-gK3CLlUwSYc1B8GrnUQrBSg7b",
    location: "Tivat, Montenegro",
    salary: "€30k - €45k",
    posted: "2d ago",
    tags: ["Support", "Entry Level"],
    premium: false,
  },
  {
    slug: "/jobs/5",
    title: "Regional Operations Lead",
    company: "Airbnb",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBg9ZwBJWRdnq0FVku-WyzAPB9tQvboqs27NgL7BOsSwKNzLfeD0zA3r9FVXqXhEb-469X9IstSvskiAoBQ-xqiI-wFeSUKYTFEtd4u9cX3Gg5jKH8WE3_39ZEjzEiC-UHQFboEPDELFYCu9K9HV7ik-DznHOS0NnbBwnqplPv44MuFNzNq86J6xj_Z1tPUDWHcLgmsXhMv84n0Wyh7-AWGGe9JJm6Li5zu7d8UGX4LjwboFNukxOrXdKTZlL-z_FY7Y0m4pzmWwr5m",
    location: "Kotor, Montenegro",
    salary: "€55k - €75k",
    posted: "3d ago",
    tags: ["Operations", "Travel"],
    premium: false,
  },
];

export default function JobsPage() {
  const [sortValue, setSortValue] = useState("relevant");

  return (
    <div className="flex min-h-screen flex-col bg-[#f9fafb] text-[#121712]">
      <Header />
      <main className="flex-grow px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <JobsPageHeader />

          <div className="flex flex-col gap-8 lg:flex-row">
            <JobsSidebar />

            <section className="min-w-0 flex-1">
              <JobsSortBar
                totalCount={128}
                sortValue={sortValue}
                onSortChange={setSortValue}
              />

              <div className="grid grid-cols-1 gap-4">
                {MOCK_JOBS.map((job) => (
                  <JobListingCard key={job.slug} {...job} />
                ))}
              </div>

              <JobsPagination currentPage={1} totalPages={9} />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
