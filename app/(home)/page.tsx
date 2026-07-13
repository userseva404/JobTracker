import { ApplicationsList } from "@/components/layout/ApplicationsList";
import { ApplicationsToolbar } from "@/components/layout/ApplicationsToolbar";
import { Pagination } from "@/components/ui/Pagination";
import { ApplicationService } from "services/ApplicationService";
import { createClientServer } from "utils/supabase/server";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; query?: string }>;
}) {
  // Await the searchParams promise if you are on Next.js 15+
  const params = await searchParams;
  const currentPage = Number(params?.page) || 1;
  const supabase = await createClientServer();

  // Get current user (assuming you have auth setup)
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return <div>Please log in</div>;

  // 1. Parse the page from the URL, default to 1
  const itemsPerPage = 5;

  // 2. Fetch data using your updated Supabase method
  const {
    data: applications,
    count,
    error,
  } = await ApplicationService.getApplications(
    supabase,
    user.id,
    params.query,
    currentPage,
    itemsPerPage,
  );

  if (error) return <div>Error loading applications</div>;

  // 3. Calculate total pages based on the exact count
  const totalPages = count ? Math.ceil(count / itemsPerPage) : 1;

  return (
    <div className="grid grid-rows-[auto_1fr] h-full pb-5">
      <ApplicationsToolbar />
      <ApplicationsList applications={applications} />
      <Pagination total={totalPages} current={currentPage} />
    </div>
  );
}
