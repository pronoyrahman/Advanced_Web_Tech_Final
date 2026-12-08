

import PropTypes from 'prop-types'
import './App.css'

interface sortControlsProps {
    sortBy: string,
    onSortChange: (value: string) => void
}

export default function SortControls({ sortBy, onSortChange }: sortControlsProps) {

    function sortDefault() {
        onSortChange("default")
    }

    function sortByName() {
        onSortChange("name")
    }

    function sortByGpa() {
        onSortChange("gpa")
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

SortControls.propTypes = {
    sortBy: PropTypes.oneOf(["default", "name", "gpa"]).isRequired,
    onSortChange: PropTypes.func.isRequired
}