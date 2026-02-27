const stats = [
  { value: "500+", label: "New Jobs Weekly" },
  { value: "120+", label: "Active Companies" },
  { value: "5k+", label: "Resumes Uploaded" },
  { value: "24h", label: "Avg. Response Time" },
];

export function StatsBar() {
  return (
    <div className="border-y border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl grid-cols-2 gap-8 px-6 py-8 md:grid md:grid-cols-4 lg:px-40">
        {stats.map(({ value, label }) => (
          <div key={label} className="text-center md:text-left">
            <p className="text-3xl font-black text-[#134e17]">{value}</p>
            <p className="text-sm font-medium text-[#678369]">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
