import Link from "next/link";
import { JobCard } from "./JobCard";

const featuredJobs = [
  {
    title: "Senior Frontend Developer",
    company: "TechCorp Montenegro",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=tech",
    location: "Podgorica",
    salary: "€2.5k - €3.5k",
    workType: "Remote Friendly",
    employmentType: "Full Time" as const,
    postedAt: "Posted 2 days ago",
  },
  {
    title: "Marketing Manager",
    company: "Adriatic Resorts",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=adriatic",
    location: "Budva",
    salary: "€1.8k - €2.5k",
    workType: "On-site",
    employmentType: "Full Time" as const,
    postedAt: "Posted 5 hours ago",
  },
  {
    title: "Product Designer (UI/UX)",
    company: "Fintech Montenegro",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=fintech",
    location: "Tivat",
    salary: "€2.0k - €3.0k",
    workType: "Hybrid",
    employmentType: "Contract" as const,
    postedAt: "Posted 1 day ago",
  },
  {
    title: "Sales Representative",
    company: "StartupHub",
    companyLogo: "https://api.dicebear.com/7.x/shapes/svg?seed=startup",
    location: "Podgorica",
    salary: "€1.2k + Comm",
    workType: "On-site",
    employmentType: "Full Time" as const,
    postedAt: "Posted 3 days ago",
  },
];

export function FeaturedJobs() {
  return (
    <section className="bg-white px-6 py-20 lg:px-40">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold text-[#121712]">
              Featured Jobs
            </h2>
            <p className="text-[#678369]">
              Hand-picked opportunities for you
            </p>
          </div>
          <Link
            href="/jobs"
            className="hidden items-center gap-1 font-bold text-[#134e17] hover:underline md:flex"
          >
            View all jobs
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredJobs.map((job) => (
            <JobCard key={`${job.company}-${job.title}`} {...job} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1 font-bold text-[#134e17] hover:underline"
          >
            View all jobs
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
