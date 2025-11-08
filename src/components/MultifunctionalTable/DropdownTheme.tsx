import { Box, FormControl, MenuItem, Select, Typography } from "@mui/material";
import { stylesTable } from "./styles";
import { useContext } from "react";
import { ThemeContext } from "../ContextTheme/context";
import type { PaletteMode } from "@mui/material/styles";

export const DropdownTheme = () => {
  const { themes, setCurrentTheme, currentTheme } = useContext(ThemeContext);

  const themeLabels: Record<PaletteMode, string> = {
    dark: "Темная",
    light: "Светлая",
  };

  return (
    <Box sx={stylesTable.wrapperDropdown}>
      <Typography>Текущая тема:</Typography>
      <FormControl focused={false}>
        <Select
          sx={stylesTable.selectTheme}
          variant={"standard"}
          onChange={(event) => setCurrentTheme(event.target.value)}
          value={currentTheme}
        >
          {themes.map((theme) => (
            <MenuItem value={theme}>{themeLabels[theme]}</MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
