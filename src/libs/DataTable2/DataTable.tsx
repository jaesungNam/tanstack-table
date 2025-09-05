"use client";

import { Box } from "@mantine/core";
import {
  flexRender,
  getCoreRowModel,
  type RowData,
  type Table,
  type TableOptions,
  useReactTable,
} from "@tanstack/react-table";

export type DataTableProps<TData extends RowData> = Omit<
  TableOptions<TData>,
  "getCoreRowModel"
>;

import React from "react";
import classes from "./DataTable.module.css";

const TableBody = <TData extends RowData>(props: { table: Table<TData> }) => {
  const { table } = props;
  return (
    <tbody>
      {table.getRowModel().rows.map((row) => {
        return (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => {
              return (
                <td
                  key={cell.id}
                  style={{
                    width: cell.column.getSize(),
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              );
            })}
          </tr>
        );
      })}
    </tbody>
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
    <table
      style={{
        ...columnSizeVars,
        width: table.getTotalSize(),
        borderCollapse: "collapse",
        tableLayout: "fixed",
      }}
    >
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              return (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  style={{
                    width: header.getSize(),
                    position: "relative",
                  }}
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
                </th>
              );
            })}
          </tr>
        ))}
      </thead>

      <MemoizedTableBody table={table} />
    </table>
  );
};

export default DataTable;
