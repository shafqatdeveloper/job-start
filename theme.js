import { createTheme } from "@mui/material";

export const lightTheme = createTheme({
    palette: {
        mode: "light",
        primary: { main: "#4b68ff" },
        secondary: { main: "#3a57e8" },
        background: {
            default: "#EFF0F2",
            paper: "#ffffff",
        },
        text: {
            primary: "#1e1e1e",
            secondary: "#6b7280",
        },
        divider: "#e5e7eb",
    },
    typography: {
        fontFamily: "'Inter', sans-serif",
        h6: { fontWeight: 600 },
    },
    shape: { borderRadius: 10 },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 2px 8px rgba(0,0,0,0.05)",
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    color: "#615F75"
                }
            }
        }
    },
});



export const darkTheme = createTheme({
    palette: {
        mode: "dark",
        primary: { main: "#5e81f4" },
        secondary: { main: "#3a57e8" },
        background: {
            default: "#050716",
            paper: "#1f2937",
        },
        text: {
            primary: "#eeeeee",
            secondary: "#9ca3af",
        },
        divider: "#374151",
    },
    typography: {
        fontFamily: "'Inter', sans-serif",
    },
    shape: { borderRadius: 10 },
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    color: "#C0C4D0"
                }
            }
        }
    },
})