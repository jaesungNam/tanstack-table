"use client";

import { Box, ScrollArea, Textarea } from "@mantine/core";
import { createColumnHelper } from "@tanstack/react-table";
import DataTable from "@/libs/DataTable2/DataTable";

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
  accessor("userName", { header: "userName" }),
  accessor("type", { header: "Type" }),
  accessor("age", { header: "Age" }),
  accessor("sex", { header: "Sex" }),
  accessor("userType", { header: "userType" }),
];

export default function Home() {
  return (
    <Box style={{ overflow: "auto", height: "100vh" }}>
      {/*<DataTable<User>
        columns={fields}
        data={users}
        columnResizeMode="onChange"
      />*/}
      <ScrollArea.Autosize w={1200}>
        <Box w="100%" bg="red"></Box>
      </ScrollArea.Autosize>
    </Box>
  );
}
