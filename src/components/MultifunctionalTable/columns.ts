import type { MRT_ColumnDef } from "material-react-table";
import type { User } from "../../DataTable/types";

export const columnsTable: MRT_ColumnDef<User>[] = [
  {
    accessorKey: "name.firstName",
    header: "Имя",
    size: 150,
  },
  {
    accessorKey: "name.lastName",
    header: "Фамилия",
    size: 150,
  },
  {
    accessorKey: "address",
    header: "Адрес",
    size: 200,
  },
  {
    accessorKey: "city",
    header: "Город",
    size: 150,
  },
  {
    accessorKey: "age",
    header: "Возраст",
    size: 150,
  },
];
