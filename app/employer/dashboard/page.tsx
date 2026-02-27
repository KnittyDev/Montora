import { EmployerHeader } from "@/app/components/employer/EmployerHeader";
import { EmployerStatsCards } from "@/app/components/employer/EmployerStatsCards";
import { EmployerPageHeader } from "@/app/components/employer/EmployerPageHeader";
import { EmployerJobFilters } from "@/app/components/employer/EmployerJobFilters";
import { EmployerJobTable } from "@/app/components/employer/EmployerJobTable";

export default function EmployerDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f6f8f6] text-[#121712]">
      <EmployerHeader />
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-40 lg:py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
          <EmployerPageHeader />
          <EmployerStatsCards />
          <EmployerJobFilters />
          <EmployerJobTable />
        </div>
      </main>
    </div>
  );
}
