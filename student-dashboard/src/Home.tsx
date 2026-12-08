
import img1 from "./img/1.jpeg";
import img2 from "./img/2.jpeg";
import img3 from "./img/3.jpeg";
import img4 from "./img/4.jpeg";
import img5 from "./img/5.jpeg";
import img6 from "./img/6.jpeg";

import { useEffect, useState } from "react";
import LoadingSpinner from "./LoadingSpinner.tsx";
import DashboardHeader from "./DashboardHeader.tsx";
import StatBadge from "./StatBadge.tsx";
import StudentCard from "./StudentCard.tsx";
import './App.css'
import SearchBar from "./SearchBar.tsx";
import SortControls from "./SortControls.tsx";

export type studentObj = {
    id: number,
    name: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: string[]
}

const student1: studentObj = {
    id: 1,
    name: "Pronoy Rahman",
    avatar: img1,
    gpa: 3.97,
    major: "Computer Science",
    credits: 120,
    courses: ["CS101", "CS102", "CS103"]
}

const student2: studentObj = {
    id: 2,
    name: "Rahman ",
    avatar: img2,
    gpa: 3.9,
    major: "Electrical Engineering",
    credits: 130,
    courses: ["EE201", "EE202", "EE203"]
}

const student3: studentObj = {
    id: 3,
    name: "mr. A.P",
    avatar: img3,
    gpa: 3.7,
    major: "Mechanical Engineering",
    credits: 110,
    courses: ["ME301", "ME302", "ME303"]
}

const student4: studentObj = {
    id: 4,
    name: "mr. rahman",
    avatar: img4,
    gpa: 3.6,
    major: "Civil Engineering",
    credits: 100,
    courses: ["CE401", "CE402", "CE403"]
}

const student5: studentObj = {
    id: 2154390,
    name: "Mehedi Hasan",
    avatar: img5,
    gpa: 2.89,
    major: "Business Administration",
    credits: 110,
    courses: ["BA101", " BA102", "BA103",]
}

const student6: studentObj = {
    id: 6,
    name: " Mr. Pronoy",
    avatar: img6,
    gpa: 3.5,
    major: "Physics",
    credits: 100,
    courses: ["PH101", "PH102", "PH103"]
}

const studentArr: studentObj[] = [student1, student2, student3, student4, student5,student6]

export default function Home() {

    let [students, setStudents] = useState<studentObj[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [favoriteIds, setFavoriteIds] = useState<number[]>([])
    let [sortBy, setSortBy] = useState<string>("default")

    useEffect(() => {
        function loadStudents() {
            setStudents(studentArr)
            setLoading(false)
        }

        const timer = setTimeout(loadStudents, 1500)

        return () => {
            clearTimeout(timer)
        }
    }, [])

    const searchText = query.toLowerCase()

    const filteredStudents = students.filter((s) =>
        s.name.toLowerCase().includes(searchText) || s.major.toLowerCase().includes(searchText)
    )

    const sortedStudents = [...filteredStudents]

    if (sortBy === "name") {
        sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortBy === "gpa") {
        sortedStudents.sort((a, b) => b.gpa - a.gpa)
    }

    useEffect(() => {
        if (loading) {
            document.title = "Dashboard — Loading..."
        } else {
            const count = filteredStudents.length
            document.title = `Dashboard — ${count} ${count === 1 ? "Student" : "Students"}`
        }
    }, [loading, filteredStudents.length])

    function toggleFavorite(id: number) {
        if (favoriteIds.includes(id)) {
            setFavoriteIds(favoriteIds.filter((favId) => favId !== id))
        } else {
            setFavoriteIds([...favoriteIds, id])
        }
    }

    let totalGpa = 0
    let deansListCount = 0

    for (const s of students) {
        totalGpa = totalGpa + s.gpa
        if (s.gpa >= 3.75) {
            deansListCount = deansListCount + 1
        }
    }

    const avgGpa = students.length > 0 ? totalGpa / students.length : 0

    return (
        <div className="dashboard">
            <DashboardHeader
                title="Student Dashboard"
                tagline="Grades, credits and courses of every student in one place"
                favoriteCount={favoriteIds.length}
            ></DashboardHeader>

            {
                (loading) ? (
                    <LoadingSpinner message="Loading students..."></LoadingSpinner>
                ) : (
                    <>
                        <section id="summary" className="summaryRow">
                            <StatBadge label="Total Students" value={students.length}></StatBadge>
                            <StatBadge label="Average GPA" value={avgGpa.toFixed(2)}></StatBadge>
                            <StatBadge label="Dean's List" value={deansListCount}></StatBadge>
                        </section>

                        <section className="toolbar">
                            <SearchBar query={query} onQueryChange={setQuery}></SearchBar>
                            <SortControls sortBy={sortBy} onSortChange={setSortBy}></SortControls>
                        </section>

                        <p className="resultInfo">Showing {sortedStudents.length} of {students.length} students</p>

                        {
                            (sortedStudents.length === 0) ? (
                                <p className="emptyMessage">No student matches "{query}". Try another name or major.</p>
                            ) : (
                                <section id="students" className="cardGrid">
                                    {
                                        sortedStudents.map((s) => (
                                            <StudentCard
                                                key={s.id}
                                                id={s.id}
                                                name={s.name}
                                                avatar={s.avatar}
                                                gpa={s.gpa}
                                                major={s.major}
                                                credits={s.credits}
                                                courses={s.courses}
                                                isFavorite={favoriteIds.includes(s.id)}
                                                onToggleFavorite={toggleFavorite}
                                            ></StudentCard>
                                        ))
                                    }
                                </section>
                            )
                        }
                    </>
                )
            }
        </div>
    );
}