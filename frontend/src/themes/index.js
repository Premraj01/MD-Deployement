import defaultTheme from "./default";

import { createMuiTheme } from "@material-ui/core";

const themes = {
  default: createMuiTheme({
    ...defaultTheme,
    typography: {
      fontFamily: "'Noto Sans', sans-serif",
      fontSize: 16,
      fontWeightRegular: 400,
      h1: { fontSize: "20px", fontWeight: 500 },
      h2: { fontSize: "18px", fontWeight: 500 },
      h3: { fontSize: "16px", fontWeight: 500 },
      h4: { fontSize: "14px", fontWeight: 600 },
      h5: { fontSize: "12px", fontWeight: 600, letterSpacing: "0.12px" },
      h6: { fontSize: "10px", fontWeight: 600, letterSpacing: "0.12px" },
      body1: { fontSize: "16px", fontWeight: 400, lineHeight: "150%" },
      body2: { fontSize: "14px", fontWeight: 400, lineHeight: "150%" },
      subtitle1: { fontSize: "16px", fontWeight: 400 },
      subtitle2: { fontSize: "13px", fontWeight: 400 },
      button: {
        fontSize: "16px",
        fontWeight: 500,
        textTransform: "capitalize",
      },
      overline: {
        fontSize: "12px",
        fontWeight: 400,
        letterSpacing: "1px",
        textTransform: "capitalize",
      },
    },
    overrides: {
      ...defaultTheme.overrides,
      MuiCssBaseline: {
        "@global": {
          body: {
            fontFamily: "'Noto Sans', sans-serif",
          },
          textarea: {
            fontFamily: "'Open Sans', sans-serif",
          },
        },
      },
    },
  }),
};

export default themes;
