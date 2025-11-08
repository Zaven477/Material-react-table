import type { PaletteMode } from "@mui/material/styles";

export type TThemeContext = {
  currentTheme: PaletteMode;
  setCurrentTheme: (arg: PaletteMode) => void;
  themes: PaletteMode[]
}