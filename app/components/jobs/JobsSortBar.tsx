"use client";

export function JobsSortBar({
  totalCount,
  sortValue,
  onSortChange,
}: {
  totalCount: number;
  sortValue: string;
  onSortChange: (value: string) => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <p className="text-sm font-medium text-gray-500">
        <span className="font-bold text-[#121712]">{totalCount}</span> Jobs Found
      </p>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-500">Sort by:</span>
        <select
          value={sortValue}
          onChange={(e) => onSortChange(e.target.value)}
          className="cursor-pointer rounded-lg border-none bg-transparent pr-8 text-sm font-semibold text-[#121712] focus:ring-0 hover:bg-gray-100"
        >
          <option value="relevant">Most Relevant</option>
          <option value="newest">Newest</option>
          <option value="salary">Highest Paid</option>
        </select>
      </div>
    </div>
  );
}
