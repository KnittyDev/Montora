"use client";

type JobRow = {
  id: string;
  title: string;
  location: string;
  workType: string;
  status: "active" | "draft" | "closed";
  applicants: number | null;
  applicantAvatars?: string[];
  postedDate: string;
};

const MOCK_JOBS: JobRow[] = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    location: "Podgorica, Montenegro",
    workType: "Remote Friendly",
    status: "active",
    applicants: 24,
    applicantAvatars: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDbGrwFv_UWDObRwPjlMpxfvi0WJAWnS74BGDtSVotSLH-5KKI6KYZIoJCpWN6WIgE4J90XmD8bXdRySCLPZcBoohKfgZlpHwJnmuzNkouUsyAv6pbBG678qABwyPIIItboIdV7UhJonz90Pq8Kn0VFD4ZzFa-W1uvq0zGID0U9JTHqNtTnjxQ4fYDn2LrIPqwVPqphaVp-ycEj1fe2x8-YAScSkuBVSwcfbWJHlvwxkQRhDYwWaHofCPMP36DVHfFGkPRb_buwwMNf",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCJK9PvVbF0q7a8qAJ3Y4sbNcCdp-QezmDxn5RV2uLbgORjHBkVn62I-iGT2ukID3wo9qd-sYEvSzH8eV-ut1y3lLtVkzRjPDSiEOMGfW3_NdE5ShnertLw9cPlAGBy9tRang6f0G_mKixMV_HDjJQY-OjTMrqHszcySDEPwXHRzGq9jOSMr8U3i3oP-ZPbwp1wk7AJzBBlrzjr0p_WHAGsESHfsLq_b__3HpP5baOcOotdrSY6TfWMpJ9vBMu7VQzspXRP8paBzj8Q",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCz6LpTsNW55uCJUqmfFezdubCS44kfoys2ZbnSLQXxXjyoL4EOpkAxNgpK9MRiZbNTXsD1nijrH2EsHHAjxU3etaEC4nfBLx0LYzciAcCRKUdpa3Mi0CLQQwt62zzClRTzCjaoH6x6dX0urXrg9biljfjsLVP8vT1R4vjTkZEGufrbAyzaZ7qq7FA1mUo3IUuyNIFXoRoFmMSUz1LKB9ei7NYICqmsLr9hzZOjrDemogGqS_X900aGe0ZJiJibZ78vWhehvokmODDi",
    ],
    postedDate: "Oct 24, 2023",
  },
  {
    id: "2",
    title: "Product Manager",
    location: "Tivat, Montenegro",
    workType: "On-site",
    status: "active",
    applicants: 18,
    applicantAvatars: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAhAcJ_Xp4hpdTFrMSY17pGApCGmMH_zrfMFMpuBbZQ0Dyuz32g3Z7XDj5rEKh9WZMMCqF2tmnuxAsbk-uD-CgyqG7gZqrbsHC8KLICsZWOV8gElhikwAvZzSQnxW2QrLRGqjZGJ4EZoXK2Ypwc5GFe-7DltvZGDRTrGYfNrN5_hF7aqvEp2ZSnRjRFB06p0tmS9aU3v9SLvDU306yit7usRD9Q3tre0WKDCR_XWi3ge8o3wk2J3TNeXgfzTpAVMq7Z92JGdDk12Lj1",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBgrZ9ClYAxwpKMLS3R90tt03uxROXW6joT-BetRUje4bu5bRSoNfv_admP9atzs8owcX2zhjxBFbl9_B1ZmVyb_E5ChvyVZrnzy4er2br2VqnzXHdrE5hQsIYvV6LMqP397QT-4GHURioV0QumkHEQYFxYNsB7YvfnpxOclJkrS1jb1j7z9HB7nUCHnZyIo_-GHwbavJ7-hcQDRsyMUWHc2CTKevb21DBX-AZKSFl9W8PzVdrtgbnsVYj1ewYTbIGAFYNdiFFyRoFl",
    ],
    postedDate: "Oct 20, 2023",
  },
  {
    id: "3",
    title: "UX/UI Designer",
    location: "Budva, Montenegro",
    workType: "Hybrid",
    status: "draft",
    applicants: null,
    postedDate: "Oct 15, 2023",
  },
  {
    id: "4",
    title: "Backend Engineer (Go)",
    location: "Podgorica, Montenegro",
    workType: "Remote",
    status: "closed",
    applicants: 42,
    applicantAvatars: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA0OZGNIApno3Jgb4LCaamYwUEGKKhMCLwF-nFA0K2ufD4jY7mwsC-IZgOaHJ-JEJWSffLaaKaAVnoCPwAOgMog87MPDWOukL6PUMgDG7mB-h0AUCdBMcOygfP36xmdTrsNPC2YMd4GphstLUAq7nLmjMrieVPp-zeTD8nIGV9gi9R9SzKFnV-pjNN9FhTPtLCCPscNsMb-JCl3zIA-3p3291JOBMpQYb5-P6Eg05OT0NtkqP12QL_MQejXBaFIzZ96ccM2rnNfgMW_",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAudmu7ZMESMFxhGyfN3MKMW0106_eQjP2ksIBk3WnLZFhWK1a82PMZi3vjrBTaXveUnexNE23Ta5h0gem93uYothvbhpJOoKooxA9-E3-pSHJP2iBqHD5jTk9iKKibEyaKJl1FDcKdCTdzG16lodKwnC_4Nzg36BIVwOWiOKeu-XK60aVevgzjtWMTAgnIdshjjgyW1fTbn80p0fADwt-YLz2pllsCUJDMaGqWW4ScsgIfUgetcdMyt_ffNfvpyn42tX6d3aQ1RQ40",
    ],
    postedDate: "Sep 12, 2023",
  },
  {
    id: "5",
    title: "Marketing Specialist",
    location: "Podgorica, Montenegro",
    workType: "Hybrid",
    status: "active",
    applicants: 8,
    applicantAvatars: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCo6cxnABYeBW-yNleeLzHEALdqXxc29O73rzHJjymXylb1AZaJZPYtubBSSaknEKxWYuV3uCerpUePzcmh3spYEF93j925Md6ZeTUrfkN_UFXPDPS9QzAQUmqBVVVL4Qj4biKi5sFleEbi_JShiAqGkfE7AgIuz-6vynlc8UKyD9r8GHWnTWixqd7K4b90wvBIReF3Irbk3Z9AM8b8UGJNCkgRxAdBHrMFsNboArhU09CJsyDlJAQBICjN1xcT2ALMKYvBSkcPMHbC",
    ],
    postedDate: "Oct 25, 2023",
  },
];

function StatusBadge({ status }: { status: JobRow["status"] }) {
  const styles = {
    active:
      "bg-green-100 text-green-800 [&>span]:bg-green-600",
    draft:
      "bg-gray-100 text-gray-800 [&>span]:bg-gray-500",
    closed:
      "bg-red-100 text-red-800 [&>span]:bg-red-600",
  };
  const labels = { active: "Active", draft: "Draft", closed: "Closed" };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      <span className="size-1.5 rounded-full" />
      {labels[status]}
    </span>
  );
}

export function EmployerJobTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b border-gray-200 bg-[#f6f8f6]/50">
              <th className="w-1/3 px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#678369]">
                Job Title
              </th>
              <th className="w-1/6 px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#678369]">
                Status
              </th>
              <th className="w-1/6 px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#678369]">
                Applicants
              </th>
              <th className="w-1/6 px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-[#678369]">
                Posted Date
              </th>
              <th className="w-1/6 px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#678369]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {MOCK_JOBS.map((job) => (
              <tr
                key={job.id}
                className="transition-colors hover:bg-[#f6f8f6]/50"
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-[#121712]">
                      {job.title}
                    </span>
                    <span className="mt-0.5 text-xs text-[#678369]">
                      {job.location} • {job.workType}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={job.status} />
                </td>
                <td className="px-6 py-4">
                  {job.applicants != null ? (
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {(job.applicantAvatars ?? []).slice(0, 3).map((src, i) => (
                          <div
                            key={i}
                            className="size-6 flex-shrink-0 rounded-full border-2 border-white bg-gray-200 bg-cover bg-center"
                            style={{ backgroundImage: `url('${src}')` }}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-[#678369]">
                        +{Math.max(0, job.applicants - Math.min(3, (job.applicantAvatars ?? []).length))}
                      </span>
                    </div>
                  ) : (
                    <span className="text-sm text-[#678369]">-</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-[#121712]">{job.postedDate}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    {job.status === "active" && (
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-lg bg-[#121712] px-3 py-1.5 text-xs font-bold text-white transition-opacity hover:opacity-80"
                      >
                        <span className="material-symbols-outlined text-sm">
                          rocket_launch
                        </span>
                        Boost
                      </button>
                    )}
                    {job.status === "draft" && (
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-[#121712] transition-colors hover:text-[#134e17]"
                      >
                        Edit
                      </button>
                    )}
                    {job.status === "closed" && (
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold text-[#121712] transition-colors hover:text-[#134e17]"
                      >
                        Relist
                      </button>
                    )}
                    <button
                      type="button"
                      className="rounded-lg p-1.5 text-[#678369] transition-colors hover:bg-[#f6f8f6] hover:text-[#121712]"
                      aria-label="More options"
                    >
                      <span className="material-symbols-outlined text-xl">
                        more_vert
                      </span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-gray-200 px-6 py-4">
        <p className="text-xs text-[#678369]">
          Showing{" "}
          <span className="font-bold text-[#121712]">1-5</span> of{" "}
          <span className="font-bold text-[#121712]">12</span> jobs
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled
            className="flex size-8 items-center justify-center rounded-lg border border-gray-200 text-[#121712] transition-colors disabled:cursor-not-allowed disabled:opacity-50 hover:bg-[#f6f8f6]"
            aria-label="Previous page"
          >
            <span className="material-symbols-outlined text-sm">
              chevron_left
            </span>
          </button>
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-lg border border-gray-200 text-[#121712] transition-colors hover:bg-[#f6f8f6]"
            aria-label="Next page"
          >
            <span className="material-symbols-outlined text-sm">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
