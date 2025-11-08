import { useState } from "react";
import { MultifunctionalTable } from "./MultifunctionalTable/MultifunctionalTable";
import { createTheme, ThemeProvider } from "@mui/material";
import { ThemeContext } from "./ContextTheme/context";
import type { PaletteMode } from "@mui/material/styles";

export const Layout = () => {
  const [currentTheme, setCurrentTheme] = useState<PaletteMode>("light");
  const themes: PaletteMode[] = ["dark", "light"];

  const tableTheme = createTheme({
    palette: {
      mode: currentTheme,
    },
  });

  return (
    <ThemeContext.Provider value={{ currentTheme, setCurrentTheme, themes }}>
      <ThemeProvider theme={tableTheme}>
        <MultifunctionalTable />
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
