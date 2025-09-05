"use client";

import { Box, Table } from "@mantine/core";
import {
  flexRender,
  getCoreRowModel,
  type Table as ReactTable,
  type RowData,
  type TableOptions,
  useReactTable,
} from "@tanstack/react-table";

export type DataTableProps<TData extends RowData> = Omit<
  TableOptions<TData>,
  "getCoreRowModel"
>;

import React from "react";
import classes from "./DataTable.module.css";

const TableBody = <TData extends RowData>(props: {
  table: ReactTable<TData>;
}) => {
  const { table } = props;
  return (
    <Table.Tbody display="grid">
      {table.getRowModel().rows.map((row) => {
        return (
          <Table.Tr key={row.id}>
            {row.getVisibleCells().map((cell) => {
              return (
                <Table.Td
                  key={cell.id}
                  style={{
                    width: `calc(var(--col-${cell.column.id}-size) * 1px)`,
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Table.Td>
              );
            })}
          </Table.Tr>
        );
      })}
    </Table.Tbody>
  );
};

const MemoizedTableBody = React.memo(
  TableBody,
  (prev, next) => prev.table.options.data === next.table.options.data,
) as typeof TableBody;

const DataTable = <TData extends RowData>(
  props: DataTableProps<TData>,
): React.ReactElement => {
  const table = useReactTable({
    ...props,
    getCoreRowModel: getCoreRowModel(),
  });

  const columnSizeVars = React.useMemo(() => {
    const headers = table.getFlatHeaders();
    const colSizes: { [key: string]: number } = {};
    for (let i = 0; i < headers.length; i++) {
      const header = headers[i]!;
      colSizes[`--header-${header.id}-size`] = header.getSize();
      colSizes[`--col-${header.column.id}-size`] = header.column.getSize();
    }
    return colSizes;
  }, [table.getState().columnSizingInfo, table.getState().columnSizing]);

  return (
    <Table
      w={table.getTotalSize()}
      style={{
        ...columnSizeVars,
        display: "grid",
      }}
    >
      <Table.Thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <Table.Tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <Table.Th
                  key={header.id}
                  colSpan={header.colSpan}
                  w={`calc(var(--header-${header?.id}-size) * 1px)`}
                  pos="relative"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                  <Box
                    {...{
                      onDoubleClick: () => header.column.resetSize(),
                      onMouseDown: header.getResizeHandler(),
                      onTouchStart: header.getResizeHandler(),
                      className: `${classes["resizer"]} ${header.column.getIsResizing() ? classes["is-resizing"] : ""}`,
                    }}
                  />
                </Table.Th>
              );
            })}
          </Table.Tr>
        ))}
      </Table.Thead>

      <MemoizedTableBody table={table} />
    </Table>
  );
};

export default DataTable;
