import { useContext } from 'react'
import type { ChangeEvent } from 'react'
import { StudentContext } from './StudentContext.tsx'
import './App.css'

export default function SearchBar() {

    const { query, setQuery } = useContext(StudentContext)

    function handleChange(e: ChangeEvent<HTMLInputElement>) {
        setQuery(e.target.value)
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