import { CssBaseline, ThemeProvider } from "@mui/material";
import { darkTheme, lightTheme } from "../../theme";

import { createContext, useContext, useState, useEffect, useMemo } from 'react'

const ThemeContext = createContext();

export const useThemeContext = () => useContext(ThemeContext)

const ThemeContextProvider = ({ children }) => {
    const [mode, setMode] = useState(localStorage.getItem("appTheme") || 'light')

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", mode);
    }, [mode]);


    const toggleTheme = () => {
        setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
    };

    useEffect(() => {
        localStorage.setItem("appTheme", mode);
    }, [mode]);

    const currentTheme = useMemo(
        () => mode === 'light' ? lightTheme : darkTheme, [mode]
    )


    return (
        <ThemeContext.Provider value={{ mode, toggleTheme }}>
            <ThemeProvider theme={currentTheme}>
                <CssBaseline>
                    {children}
                </CssBaseline>
            </ThemeProvider>
        </ThemeContext.Provider>
    )
}



export default ThemeContextProvider