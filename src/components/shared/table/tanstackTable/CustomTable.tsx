"use client";
import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  SortingState,
  useReactTable,
} from "@tanstack/react-table";
import Pagination from "./Pagination";
import TableSkeleton from "./TableSkeleton";
import {
  LuArrowDown,
  LuArrowUp,
  LuArrowUpDown,
  LuSearch,
} from "react-icons/lu";
import { ICustomTable } from "@/types/share-component.type";
import { debounce } from "lodash-es";

export default function CustomTable<T extends object>({
  data,
  columns,
  isLoading,
  pageCount,
  totalItems,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  onSearchChange,
  onSortChange,
  searchPlaceholder = "Search…",
  showSearchbar = true,
}: ICustomTable<T>) {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize,
  });

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        onSearchChange?.(value);
      }, 500),
    [onSearchChange],
  );

  useEffect(() => {
    debouncedSearch(globalFilter);
  }, [globalFilter, debouncedSearch]);

  useEffect(() => {
    onPageChange?.(pagination.pageIndex + 1);
    onPageSizeChange?.(pagination.pageSize);
  }, [pagination, onPageChange, onPageSizeChange]);

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, pagination, sorting },
    manualPagination: true,
    manualSorting: true,
    pageCount,
    onPaginationChange: setPagination,
    onSortingChange: (update) => {
      const newSorting = update instanceof Function ? update(sorting) : update;
      setSorting(newSorting);
      if (newSorting[0]) {
        const { id, desc } = newSorting[0];
        onSortChange?.(id, desc ? "desc" : "asc");
      }
    },
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onGlobalFilterChange: setGlobalFilter,
  });

  return (
    <section className="flex flex-col gap-4">
      {/* Search bar */}
      {showSearchbar && (
        <div className="glass-card p-3" style={{ borderRadius: "0.875rem" }}>
          <div className="flex items-center gap-2 glass-input rounded-lg px-4 py-2.5 w-full md:w-72">
            <LuSearch className="text-white/35 w-4 h-4 shrink-0" />
            <input
              type="text"
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full bg-transparent outline-none text-sm text-white placeholder:text-white/25"
            />
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl" style={{
        background: "oklch(1 0 0 / 0.04)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        border: "1px solid oklch(1 0 0 / 0.09)",
        boxShadow: "0 8px 32px oklch(0 0 0 / 0.45)",
      }}>
        <table className="min-w-full border-collapse">
          {/* Header */}
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr
                key={headerGroup.id}
                style={{ borderBottom: "1px solid oklch(1 0 0 / 0.08)" }}
              >
                {headerGroup.headers.map((header) => {
                  const canSort = header.column.getCanSort();
                  return (
                    <th
                      key={header.id}
                      onClick={canSort ? header.column.getToggleSortingHandler?.() : undefined}
                      aria-sort={
                        header.column.getIsSorted() === "asc"
                          ? "ascending"
                          : header.column.getIsSorted() === "desc"
                            ? "descending"
                            : "none"
                      }
                      className={`select-none text-xs font-semibold text-start text-white/40 uppercase tracking-wider py-3.5 px-6 ${
                        canSort ? "cursor-pointer hover:text-white/60 transition-colors" : ""
                      }`}
                      style={{ background: "oklch(0 0 0 / 0.20)" }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {flexRender(header.column.columnDef.header, header.getContext())}
                        {canSort && (
                          <span className="text-white/25">
                            {header.column.getIsSorted() === "asc" ? (
                              <LuArrowUp className="w-3 h-3 text-primary-500" />
                            ) : header.column.getIsSorted() === "desc" ? (
                              <LuArrowDown className="w-3 h-3 text-primary-500" />
                            ) : (
                              <LuArrowUpDown className="w-3 h-3" />
                            )}
                          </span>
                        )}
                      </span>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>

          {/* Body */}
          <tbody>
            {isLoading ? (
              <TableSkeleton columns={columns.length} rows={8} />
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="group transition-colors"
                  style={{ borderBottom: "1px solid oklch(1 0 0 / 0.06)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "oklch(1 0 0 / 0.03)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-6 py-4 text-sm text-white/75"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-6 py-16 text-center text-white/30 font-medium"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(1 0 0 / 0.05)" }}>
                      <span className="text-xl">📭</span>
                    </div>
                    <p className="text-white/40 text-sm">No data found</p>
                    {globalFilter && (
                      <p className="text-white/25 text-xs">
                        No results match &quot;{globalFilter}&quot;
                      </p>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination table={table} totalItems={totalItems} />
    </section>
  );
}
