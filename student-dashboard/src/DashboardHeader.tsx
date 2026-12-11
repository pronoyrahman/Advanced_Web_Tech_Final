import PropTypes from 'prop-types'
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext.tsx'
import { StudentContext } from './StudentContext.tsx'
import './App.css'

interface dashboardHeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: dashboardHeaderProps) {

    const { theme, toggleTheme } = useContext(ThemeContext)
    const { favoriteIds } = useContext(StudentContext)

    return (
        <header className="dashboardHeader">
            <h1 className="dashboardTitle">{title}</h1>
            <p className="dashboardTagline">{tagline}</p>

            <nav className="dashboardNav">
                <a href="#summary">Summary</a>
                <a href="#add-student">Add Student</a>
                <a href="#students">Students</a>
                <span className="favoriteCount">★ Favorites: {favoriteIds.length}</span>
                <button type="button" className="themeToggle" onClick={toggleTheme}>
                    {theme === "light" ? "☾ Dark mode" : "☀ Light mode"}
                </button>
            </nav>
        </header>
    );
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired
}