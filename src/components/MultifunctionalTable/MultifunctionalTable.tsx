import { MRT_Localization_RU } from "material-react-table/locales/ru";
import { dataTable } from "../../DataTable/data";
import { columnsTable } from "./columns";
import { MaterialReactTable } from "material-react-table";
import { DropdownTheme } from "./DropdownTheme";
import { Box, Typography } from "@mui/material";
import { stylesTable } from "./styles";

export const MultifunctionalTable = () => {
  return (
    <Box sx={stylesTable.wrapperContainer}>
      <Typography sx={stylesTable.title}>
        Многофункциональная таблица
      </Typography>
      <Box sx={stylesTable.tableWrapper}>
        <MaterialReactTable
          columns={columnsTable}
          data={dataTable}
          initialState={{ pagination: { pageIndex: 0, pageSize: 5 } }}
          muiPaginationProps={{ rowsPerPageOptions: [5, 10] }}
          localization={MRT_Localization_RU}
          renderBottomToolbarCustomActions={() => <DropdownTheme />}
        />
      </Box>
    </Box>
  );
};
