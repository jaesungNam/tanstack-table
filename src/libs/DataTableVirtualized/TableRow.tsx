import { Box, Table } from "@mantine/core";
import { flexRender, type Row, type RowData } from "@tanstack/react-table";
import type { VirtualItem, Virtualizer } from "@tanstack/react-virtual";

export type TableRowProps<TData extends RowData> = {
  row: Row<TData>;
  virtualRow: VirtualItem;
  rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
};

const TableRow = <TData extends RowData>(props: TableRowProps<TData>) => {
  const { virtualRow, row, rowVirtualizer } = props;
  return (
    <Table.Tr
      data-index={virtualRow.index} //needed for dynamic row height measurement
      ref={(node) => rowVirtualizer.measureElement(node)} //measure dynamic row height
      key={row.id}
      style={{
        display: "flex",
        position: "absolute",
        transform: `translateY(${virtualRow.start}px)`, //this should always be a `style` as it changes on scroll
        width: "100%",
      }}
    >
      {row.getVisibleCells().map((cell) => {
        return (
          <Table.Td
            key={cell.id}
            style={{
              display: "flex",
              width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
            }}
          >
            <Box
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </Box>
          </Table.Td>
        );
      })}
    </Table.Tr>
  );
};

export default TableRow;
