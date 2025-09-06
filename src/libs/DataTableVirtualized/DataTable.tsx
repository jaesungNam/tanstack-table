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

import { useMounted } from "@mantine/hooks";
import React, { useRef } from "react";
import classes from "./DataTable.module.css";
import TableBody from "./TableBody";

const DataTable = <TData extends RowData>(
  props: DataTableProps<TData>,
): React.ReactElement => {
  const tableContainerRef = useRef<HTMLDivElement>(null);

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

  const mounted = useMounted();

  return (
    <Box
      ref={tableContainerRef}
      style={{
        overflow: "auto", //our scrollable table container
        position: "relative", //needed for sticky header
        height: "400px", //should be a fixed height
      }}
    >
      <Table
        style={{
          minWidth: "100%",
          width: table.getTotalSize(),
          display: "grid",
          ...columnSizeVars,
        }}
        striped
      >
        <Table.Thead
          style={{
            display: "grid",
            position: "sticky",
            top: 0,
            zIndex: 1,
          }}
        >
          {table.getHeaderGroups().map((headerGroup) => (
            <Table.Tr
              key={headerGroup.id}
              style={{
                display: "flex",
                width: "100%",
              }}
            >
              {headerGroup.headers.map((header) => {
                return (
                  <Table.Th
                    key={header.id}
                    colSpan={header.colSpan}
                    style={{
                      width: `calc(var(--header-${header?.id}-size) * 1px)`,
                      display: "flex",
                      position: "relative",
                    }}
                  >
                    <Box
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                    </Box>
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

        {mounted && (
          <TableBody table={table} tableContainerRef={tableContainerRef} />
        )}
      </Table>
    </Box>
  );
};

export default DataTable;
