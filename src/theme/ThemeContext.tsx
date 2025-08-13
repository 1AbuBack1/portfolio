import { createContext, useContext, useState, type ReactNode } from "react";
import { darkTheme, lightTheme, type ThemeType } from "./theme";
import React from "react";


interface ThemeContextType {
    theme: ThemeType
    toggleTheme: () => void;
    isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [isDark, setIsDark] = useState<boolean>(false);
    const toggleTheme = (): void => setIsDark(prev => !prev);
    const theme = isDark ? darkTheme : lightTheme

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, isDark }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be within ThemeProvider");

    return context;

}

