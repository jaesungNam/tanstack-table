"use client";

import { Box, Table } from "@mantine/core";
import {
  flexRender,
  getCoreRowModel,
  type RowData,
  type TableOptions,
  useReactTable,
} from "@tanstack/react-table";

export type DataTableProps<TData extends RowData> = Omit<
  TableOptions<TData>,
  "getCoreRowModel"
>;

import classes from "./DataTable.module.css";

const DataTable = <TData extends RowData>(
  props: DataTableProps<TData>,
): React.ReactElement => {
  const table = useReactTable({
    ...props,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table
      style={{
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
    </table>
  );
};

export default DataTable;
