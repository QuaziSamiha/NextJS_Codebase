import { ColumnDef } from "@tanstack/react-table";
import { CategoryStatus, ICategory } from "../types/category.type";
import CustomTooltipPrimary from "@/components/shared/tooltip/CustomTooltipPrimary";
import { truncateText } from "@/lib/utils/truncateText";

const statusStyles: Record<string, { color: string; bg: string; border: string }> = {
  [CategoryStatus.ACTIVE]: {
    color: "oklch(0.72 0.15 145)",
    bg: "oklch(0.60 0.15 145 / 0.15)",
    border: "oklch(0.60 0.15 145 / 0.30)",
  },
  [CategoryStatus.INACTIVE]: {
    color: "oklch(0.72 0.19 15)",
    bg: "oklch(0.53 0.21 15 / 0.15)",
    border: "oklch(0.53 0.21 15 / 0.30)",
  },
  [CategoryStatus.DRAFT]: {
    color: "oklch(0.72 0.16 250)",
    bg: "oklch(0.55 0.16 250 / 0.15)",
    border: "oklch(0.55 0.16 250 / 0.30)",
  },
  [CategoryStatus.ARCHIVED]: {
    color: "oklch(0.78 0.15 80)",
    bg: "oklch(0.65 0.15 80 / 0.15)",
    border: "oklch(0.65 0.15 80 / 0.30)",
  },
  [CategoryStatus.HIDDEN]: {
    color: "oklch(0.65 0.008 340)",
    bg: "oklch(0.50 0.008 340 / 0.12)",
    border: "oklch(0.50 0.008 340 / 0.25)",
  },
};

export const getCategoryColumns = (
  handleView: (data: ICategory) => void,
  handleEdit: (data: ICategory) => void,
): ColumnDef<ICategory>[] => [
  {
    accessorKey: "name",
    header: "Category Name",
    cell: ({ row }) => (
      <span className="text-sm text-white/80 capitalize">
        {truncateText(row.original.name, 50)}
      </span>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const s = statusStyles[row.original.status] ?? statusStyles[CategoryStatus.HIDDEN];
      return (
        <span
          className="inline-block capitalize text-xs font-semibold px-3 py-1 rounded-full"
          style={{
            color: s.color,
            background: s.bg,
            border: `1px solid ${s.border}`,
          }}
        >
          {row.original.status.toLowerCase()}
        </span>
      );
    },
  },
  {
    accessorKey: "actions",
    header: "Action",
    enableSorting: false,
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <button onClick={() => handleView(row.original)}>
          <CustomTooltipPrimary action="view" content="View" />
        </button>
        <button onClick={() => handleEdit(row.original)}>
          <CustomTooltipPrimary action="edit" content="Edit" />
        </button>
      </div>
    ),
  },
];
