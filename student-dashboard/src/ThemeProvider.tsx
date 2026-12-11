

import PropTypes from "prop-types";
import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext } from "./ThemeContext";


interface themeProviderProps {
    children: ReactNode
}

export default function ThemeProvider ({children}:themeProviderProps){
    const[theme, setTheme]= useState<string>("light")

    function toggleTheme(){
        if(theme==="light")
        {
            setTheme("dark")
        }else{
            setTheme("light")
        }
    }

    useEffect(()=>{
        document.body.className=theme
    },[theme])

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );

}


ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired
}