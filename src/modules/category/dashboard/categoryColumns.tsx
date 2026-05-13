import { ColumnDef } from "@tanstack/react-table";
import { CategoryStatus, ICategory } from "../types/category.type";
import CustomTooltipPrimary from "@/components/shared/tooltip/CustomTooltipPrimary";
import { truncateText } from "@/lib/utils/truncateText";

export const getCategoryColumns = (
  handleView: (data: ICategory) => void,
  handleEdit: (data: ICategory) => void,
): ColumnDef<ICategory>[] => [
  {
    accessorKey: "name",
    header: "Category Name",
    cell: ({ row }) => (
      <div className={`text-sm capitalize text-slate-800`}>
        {truncateText(row.original.name, 50)}
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <div
        className={`capitalize font-semibold text-sm w-fit rounded px-3 py-1.5 ${
          row.original.status === CategoryStatus.ACTIVE
            ? "text-green-600 bg-green-100"
            : row.original.status === CategoryStatus.INACTIVE
              ? "text-red-600 bg-red-100"
              : row.original.status === CategoryStatus.DRAFT
                ? "text-blue-600 bg-blue-100"
                : row.original.status === CategoryStatus.ARCHIVED
                  ? "text-yellow-600 bg-yellow-100"
                  : "text-gray-600 bg-gray-100"
        }`}
      >
        {row.original.status.toLowerCase()}
      </div>
    ),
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
