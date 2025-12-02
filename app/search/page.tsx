import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";
import SearchList from "@/components/SearchList";
import Sidebar from "@/components/Sidebar";
import { searchUsers } from "@/lib/searchUsers";

interface searchParamsProps {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}

export default async function SearchPage({ searchParams }: searchParamsProps) {
  const params = searchParams ? await searchParams : {};
  const query = params.query || "";
  const currentPage = Number(params?.page) || 1;
  const { totalPages } = await searchUsers(query, currentPage);

  return (
    <div className="flex min-h-screen ml-20">
      <Sidebar />
      <div className="flex flex-col items-center w-full mt-10 px-8">
        <h1 className="text-4xl text-center font-bold text-orange-600">Search</h1>
        <div className="mt-4 md:mt-8 w-full max-w-xs lg:max-w-md">
          <SearchBar />
        </div>
        {/* Add Suspense later for user cards */}
        <div className="w-full max-w-lg lg:max-w-xl">
          <SearchList query={query} page={currentPage} />
        </div>
        <div className="mt-auto flex w-full justify-center py-6">
          <Pagination totalPages={totalPages} />
        </div>
      </div>
    </div>
  )
}