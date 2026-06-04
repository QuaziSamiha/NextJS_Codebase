interface ITableSkeletonProps {
  columns: number;
  rows: number;
}

export default function TableSkeleton({ columns, rows }: ITableSkeletonProps) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <tr
          key={rowIdx}
          className="animate-pulse"
          style={{ borderBottom: "1px solid oklch(1 0 0 / 0.05)" }}
        >
          {Array.from({ length: columns }).map((_, colIdx) => (
            <td key={colIdx} className="px-6 py-4">
              <div
                className="h-4 w-full rounded-md"
                style={{ background: "oklch(1 0 0 / 0.06)" }}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
