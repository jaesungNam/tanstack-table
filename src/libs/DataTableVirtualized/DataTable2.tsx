"use client";

import { Box, ScrollArea, Table } from "@mantine/core";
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

import { useElementSize, useMergedRef, useMounted } from "@mantine/hooks";
import React, { useRef } from "react";
import classes from "./DataTable.module.css";
import TableBody from "./TableBody";

const DataTable = <TData extends RowData>(
  props: DataTableProps<TData>,
): React.ReactElement => {
  const tableContainerRef = useRef<HTMLDivElement>(null);

  const table = useReactTable({
    ...props,
    defaultColumn: {
      minSize: 50,
    },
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

  useMounted();

  return (
    <ScrollArea.Autosize
      h={400}
      w={700}
      scrollbars="xy"
      viewportRef={tableContainerRef}
      offsetScrollbars="present"
      type="always"
      pos="relative"
      classNames={{
        scrollbar: classes["scrollbar"],
      }}
      style={
        {
          // position: "relative",
          // overflow: "auto", //our scrollable table container
          // height: 400,
        }
      }
    >
      <Table
        style={{
          width: "100%",
          // minWidth: "100%",
          // width: table.getTotalSize(),
          //width: 3000,
          display: "grid",
          ...columnSizeVars,
        }}
        striped
      >
        <Table.Thead
          style={{
            backgroundColor: "white",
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
        <TableBody table={table} tableContainerRef={tableContainerRef} />
        {/*{mounted && (
          <TableBody table={table} tableContainerRef={tableContainerRef} />
        )}*/}
      </Table>
    </ScrollArea.Autosize>
  );
};

export default DataTable;
