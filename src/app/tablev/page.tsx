"use client";

import { Box } from "@mantine/core";
import { createColumnHelper } from "@tanstack/react-table";
import DataTable from "@/libs/DataTableVirtualized/DataTable";

type User = {
  id: string;
  userName: string;
  type: string;
  age: number;
  sex: string;
  userType: string;
};

const users: User[] = [];

for (let i = 0; i < 1000; i++) {
  users.push({
    id: `id_${i}`,
    userName: `userName_${i}`,
    type: `type_${i}`,
    age: i,
    sex: `sex_${i}`,
    userType: `userType_${i}`,
  });
}

const { accessor } = createColumnHelper<User>();

const fields = [
  accessor("id", { header: "ID" }),
  accessor("userName", {
    header: "userName",
    meta: { fillWidth: true },
  }),
  accessor("type", {
    header: "Type",
    meta: { fillWidth: true },
  }),
  accessor("age", { header: "Age" }),
  accessor("sex", { header: "Sex" }),
  accessor("userType", { header: "userType" }),
];

export default function Home() {
  console.log(fields);
  return (
    <Box style={{ height: "100vh", width: "100%" }}>
      <DataTable<User>
        columns={fields}
        data={users}
        columnResizeMode="onChange"
      />
    </Box>
  );
}
