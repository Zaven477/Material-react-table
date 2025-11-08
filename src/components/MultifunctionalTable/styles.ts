export const stylesTable = {
  wrapperContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
    height: "100vh",
  },
  title: {
    marginBottom: "10px",
    textAlign: "center",
    padding: "0 20px",
    fontSize: "20px",
    fontWeight: "bold",
  },
  tableWrapper: {
    maxWidth: 1000,
    width: "100%",
  },
  wrapperDropdown: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginLeft: "10px",
    "@media (max-width: 690px)": {
      flexDirection: "column",
    },
  },
  selectTheme: {
    "&:before": {
      borderBottom: "none",
    },
    "&:hover:not(.Mui-disabled):before": {
      borderBottom: "none",
    },
  },
}
