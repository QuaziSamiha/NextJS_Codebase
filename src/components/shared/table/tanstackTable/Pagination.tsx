import React from "react";
import { GrFormPrevious, GrFormNext } from "react-icons/gr";
import PaginationSkeleton from "./PaginationSkeleton";
import { ITablePagination } from "@/types/share-component.type";

export default function Pagination<T extends object>({
  table,
  totalItems,
  isLoading,
}: ITablePagination<T>) {
  const pageCount = Math.max(table.getPageCount(), 1);
  const currentPage = table.getState().pagination.pageIndex + 1;
  const pageSize = table.getState().pagination.pageSize;

  const fromRow = (currentPage - 1) * pageSize + 1;
  const toRow = totalItems ? Math.min(currentPage * pageSize, totalItems) : undefined;

  const getPageNumbers = (): (number | string)[] => {
    if (pageCount <= 5) return Array.from({ length: pageCount }, (_, i) => i + 1);
    const maxVisible = 3;
    if (currentPage <= maxVisible) return [1, 2, 3, "...", pageCount];
    if (currentPage > pageCount - maxVisible)
      return [1, "...", pageCount - 2, pageCount - 1, pageCount];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", pageCount];
  };

  if (isLoading) return <PaginationSkeleton />;

  return (
    <section
      className="px-5 py-3 rounded-xl"
      style={{
        background: "oklch(1 0 0 / 0.04)",
        border: "1px solid oklch(1 0 0 / 0.08)",
      }}
    >
      <div className="flex items-center justify-between">
        {/* Row count */}
        <span className="text-xs text-white/35 font-medium">
          Showing{" "}
          <span className="text-white/55">
            {fromRow}–{toRow ?? "…"}
          </span>{" "}
          of{" "}
          <span className="text-white/55">{totalItems ?? "…"}</span>
        </span>

        {/* Page buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label="Previous page"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-white/60 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer transition-all"
            style={{ background: "oklch(1 0 0 / 0.06)", border: "1px solid oklch(1 0 0 / 0.10)" }}
          >
            <GrFormPrevious className="w-4 h-4" />
          </button>

          {getPageNumbers().map((page, idx) =>
            typeof page === "number" ? (
              <button
                key={idx}
                onClick={() => table.setPageIndex(page - 1)}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold cursor-pointer transition-all"
                style={
                  currentPage === page
                    ? {
                        background: "linear-gradient(135deg, #9B2545 0%, #5C1025 100%)",
                        color: "white",
                        boxShadow: "0 4px 12px oklch(0.44 0.17 5 / 0.40)",
                      }
                    : {
                        background: "oklch(1 0 0 / 0.05)",
                        border: "1px solid oklch(1 0 0 / 0.08)",
                        color: "oklch(0.65 0.008 340)",
                      }
                }
              >
                {page}
              </button>
            ) : (
              <span key={idx} className="px-1 text-white/20 text-sm select-none">
                …
              </span>
            ),
          )}

          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label="Next page"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-white/60 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer transition-all"
            style={{ background: "oklch(1 0 0 / 0.06)", border: "1px solid oklch(1 0 0 / 0.10)" }}
          >
            <GrFormNext className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
