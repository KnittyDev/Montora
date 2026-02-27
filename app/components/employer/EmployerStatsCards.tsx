const STATS = [
  {
    label: "Active Jobs",
    value: "12",
    change: "+2",
    icon: "work",
    iconBg: "bg-[#dcfce7] text-[#134e17]",
  },
  {
    label: "Total Views",
    value: "4.2k",
    change: "+15%",
    icon: "visibility",
    iconBg: "bg-[#dcfce7] text-[#134e17]",
  },
  {
    label: "Total Applicants",
    value: "156",
    change: "+8%",
    icon: "group",
    iconBg: "bg-[#dcfce7] text-[#134e17]",
  },
  {
    label: "Interviews",
    value: "28",
    change: "+12%",
    icon: "calendar_month",
    iconBg: "bg-[#dcfce7] text-[#134e17]",
  },
];

export function EmployerStatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-4 flex items-start justify-between">
            <div
              className={`rounded-lg p-2 ${stat.iconBg}`}
            >
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-1 text-xs font-bold text-[#134e17]">
              <span className="material-symbols-outlined text-xs">
                trending_up
              </span>
              {stat.change}
            </span>
          </div>
          <p className="text-sm font-medium text-[#678369]">{stat.label}</p>
          <p className="mt-1 text-3xl font-bold text-[#121712]">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
