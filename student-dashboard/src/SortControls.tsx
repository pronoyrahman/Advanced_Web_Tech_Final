import { useContext } from 'react'
import { StudentContext } from './StudentContext.tsx'
import './App.css'

export default function SortControls() {

    const { sortBy, setSortBy } = useContext(StudentContext)

    function sortDefault() {
        setSortBy("default")
    }

    function sortByName() {
        setSortBy("name")
    }

    function sortByGpa() {
        setSortBy("gpa")
    }

    return (
        <div className="sortControls">
            <span className="sortLabel">Sort by:</span>
            <button type="button" className={sortBy === "default" ? "sortButton active" : "sortButton"} onClick={sortDefault}>Default</button>
            <button type="button" className={sortBy === "name" ? "sortButton active" : "sortButton"} onClick={sortByName}>Name (A–Z)</button>
            <button type="button" className={sortBy === "gpa" ? "sortButton active" : "sortButton"} onClick={sortByGpa}>GPA (High to Low)</button>
        </div>
    );
}