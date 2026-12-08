
import PropTypes from 'prop-types'
import type { ChangeEvent } from 'react'
import './App.css'

interface searchBarProps {
    query: string,
    onQueryChange: (value: string) => void
}

export default function SearchBar({ query, onQueryChange }: searchBarProps) {

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        onQueryChange(e.target.value)
    }

    return (
        <div className="searchBar">
            <input
                className="searchInput"
                type="text"
                placeholder="Search by name or major"
                aria-label="Search students by name or major"
                value={query}
                onChange={handleChange}
            ></input>
        </div>
    );
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onQueryChange: PropTypes.func.isRequired
}