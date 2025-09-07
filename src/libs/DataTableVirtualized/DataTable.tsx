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
import React, { useEffect, useRef } from "react";
import classes from "./DataTable.module.css";
import TableBody from "./TableBody";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    fillWidth?: boolean;
  }
}

const DataTable = <TData extends RowData>(
  props: DataTableProps<TData>,
): React.ReactElement => {
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const [fillWidthColumnsInitialized, setFillWidthColumnsInitialized] =
    React.useState(false);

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

  /* tableContainerRef 가 최초 null 로 넘어감 강제로 리렌더링 시킴, 디른빙밥으로 해야힘 ㅎ*/

  useEffect(() => {
    /*if (fillWidthColumnsInitialized) {
      return;
    }

    const tableWidth = tableRef.current?.clientWidth;

    if (!tableWidth) return;

    const fillWidthColumns = tableRef?.current?.querySelectorAll(
      "[data-fill-width=true]",
    );

    fillWidthColumns?.forEach((el) => {
      const headerId = el.getAttribute("data-header-id");
      const width = el.getBoundingClientRect().width;
      if (headerId) {
        table.setColumnSizing((prev) => {
          console.log(width);
          return {
            ...prev,
            [headerId]: Math.floor(width),
          };
        });
      }
    });
    setFillWidthColumnsInitialized(true);*/
  }, [fillWidthColumnsInitialized]);

  return (
    <ScrollArea.Autosize
      h={400}
      scrollbars="xy"
      viewportRef={tableContainerRef}
      offsetScrollbars
      type="always"
      pos="relative"
      classNames={{
        scrollbar: classes["scrollbar"],
      }}
    >
      <Table
        ref={tableRef}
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
                const fillWidth = !!header.column.columnDef.meta?.fillWidth;
                console.log(header.column.columnDef);
                return (
                  <Table.Th
                    key={header.id}
                    colSpan={header.colSpan}
                    data-fill-width={header.column.columnDef.meta?.fillWidth}
                    data-header-id={header.id}
                    style={{
                      width: `calc(var(--header-${header?.id}-size) * 1px)`,
                      display: "flex",
                      position: "relative",
                      ...(header.column.columnDef.size === undefined && {
                        flex: 1,
                      }),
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
