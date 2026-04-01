"use client";

import Link from "next/link";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";

interface PaginationNavProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PaginationNav({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationNavProps) {
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <Pagination className="flex justify-center">
      <PaginationContent className="flex justify-center space-x-4">
        {/* Previous button */}
        <PaginationItem>
          <PaginationPrevious
            className={
              currentPage === 1 ? "pointer-events-none opacity-50" : ""
            }
            onClick={() => onPageChange(currentPage - 1)}
          ></PaginationPrevious>
        </PaginationItem>

        <PaginationItem className="flex-1" key={currentPage}>
          <PaginationLink
            onClick={() => onPageChange(currentPage)}
            // isActive={currentPage === currentPage}
            isActive
          >
            {currentPage}
          </PaginationLink>
        </PaginationItem>

        {/* Next button */}
        <PaginationItem>
          <PaginationNext
            onClick={() => onPageChange(currentPage + 1)}
            className={
              currentPage === totalPages ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
