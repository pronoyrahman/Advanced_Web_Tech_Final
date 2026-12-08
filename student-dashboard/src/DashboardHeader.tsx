import PropTypes from 'prop-types'
import './App.css'

interface dashboardHeaderProps {
    title: string,
    tagline: string,
    favoriteCount: number
}

export default function DashboardHeader({ title, tagline, favoriteCount }: dashboardHeaderProps) {
    return (
        <header className="dashboardHeader">
            <h1 className="dashboardTitle">{title}</h1>
            <p className="dashboardTagline">{tagline}</p>

            <nav className="dashboardNav">
                <a href="#summary">Summary</a>
                <a href="#students">Students</a>
                <a href="https://www.aiub.edu" target="_blank" rel="noreferrer">AIUB</a>
                <span className="favoriteCount">★ Favorites: {favoriteCount}</span>
            </nav>
        </header>
    );
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired
}