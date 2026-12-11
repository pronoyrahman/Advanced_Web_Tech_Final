

import { createContext } from "react";

export type themeContextType ={
    theme: string,
    toggleTheme: () => void;
}

export const ThemeContext = createContext<themeContextType>({
    theme:"light",
    toggleTheme:() =>{}
})