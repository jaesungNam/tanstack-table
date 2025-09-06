import { Table } from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import type { Table as ReactTable, Row, RowData } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import TableRow from "@/libs/DataTableVirtualized/TableRow";

export type TableBodyProps<TData extends RowData> = {
  table: ReactTable<TData>;
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
};

const TableBody = <TData extends RowData>(props: TableBodyProps<TData>) => {
  const { table, tableContainerRef } = props;
  const { rows } = table.getRowModel();
  // Important: Keep the row virtualizer in the lowest component possible to avoid unnecessary re-renders.
  const rowVirtualizer = useVirtualizer<HTMLDivElement, HTMLTableRowElement>({
    count: rows.length,
    estimateSize: () => 36.25, //estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    //measure dynamic row height, except in firefox because it measures table border height incorrectly
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 5,
  });

  return (
    <Table.Tbody
      style={{
        display: "grid",
        height: `${rowVirtualizer.getTotalSize()}px`, //tells scrollbar how big the table is
        position: "relative", //needed for absolute positioning of rows
      }}
    >
      {rowVirtualizer.getVirtualItems().map((virtualRow) => {
        const row = rows[virtualRow.index] as Row<TData>;
        return (
          <TableRow
            key={row.id}
            row={row}
            virtualRow={virtualRow}
            rowVirtualizer={rowVirtualizer}
          />
        );
      })}
    </Table.Tbody>
  );
};

export default TableBody;
