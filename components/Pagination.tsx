"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex gap-2">
      <Link
        className={`rounded-md bg-orange-600 text-white px-3 py-1 ${
          currentPage === 1 ? "opacity-50 pointer-events-none" : ""
        }`}
        href={createPageURL(currentPage - 1)}
      >
        Prev
      </Link>

      <span className="rounded-md bg-orange-400 text-white px-3 py-1">
        {currentPage} / {totalPages}
      </span>

      <Link
        className={`rounded-md bg-orange-600 text-white px-3 py-1 ${
          currentPage === totalPages ? "opacity-50 pointer-events-none" : ""
        }`}
        href={createPageURL(currentPage + 1)}
      >
        Next
      </Link>
    </div>
  );
}
