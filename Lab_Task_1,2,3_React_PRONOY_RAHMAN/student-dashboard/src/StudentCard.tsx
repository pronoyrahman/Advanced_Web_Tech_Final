import PropTypes from 'prop-types'
import { useContext, useState } from 'react'
import { StudentContext } from './StudentContext.tsx'
import CourseTag from './CourseTag.tsx'
import StatBadge from './StatBadge.tsx'
import './App.css'

const courseColors: string[] = ["#2f6b4f", "#c2410c", "#7c3a6e", "#8a6d1f", "#b4234b"]

interface studentCardProps {
    id: number,
    name: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: string[]
}

export default function StudentCard({ id, name, avatar, gpa, major, credits, courses }: studentCardProps) {

    const { favoriteIds, toggleFavorite, removeStudent } = useContext(StudentContext)

    const [favorite, setFavorite] = useState<boolean>(favoriteIds.includes(id))

    function handleFavorite() {
        setFavorite(!favorite)
        toggleFavorite(id)
    }

    function handleRemove() {
        removeStudent(id)
    }

    const initials = name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase()

    return (
        <div className="studentCard">

            <div className="cardTop">
                {
                    (avatar !== "") ? (
                        <img className="studentAvatar" src={avatar} alt={name}></img>
                    ) : (
                        <div className="studentAvatar avatarInitials">{initials}</div>
                    )
                }
                <div>
                    <h2 className="studentName">{name}</h2>
                    <p className="studentInfo">ID: {id}</p>
                    <p className="studentInfo">{major}</p>
                    {
                        (gpa >= 3.75) ? (<span className="deansBadge">Dean's List</span>) : (null)
                    }
                </div>
                <button
                    type="button"
                    className={favorite ? "favoriteButton active" : "favoriteButton"}
                    aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
                    onClick={handleFavorite}
                >
                    {favorite ? "★" : "☆"}
                </button>
            </div>

            <div className="statRow">
                <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </div>

            <div className="courseList">
                {
                    courses.map((course, index) => (
                        <CourseTag key={index} courseName={course} color={courseColors[index % courseColors.length]}></CourseTag>
                    ))
                }
            </div>

            <button type="button" className="removeButton" onClick={handleRemove}>Remove Student</button>
        </div>
    );
}

StudentCard.propTypes = {
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(PropTypes.string).isRequired
}