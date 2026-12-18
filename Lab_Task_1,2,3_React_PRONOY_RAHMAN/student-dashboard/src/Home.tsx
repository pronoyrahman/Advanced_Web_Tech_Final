import { useContext, useEffect } from "react";
import { StudentContext } from "./StudentContext.tsx";
import DashboardHeader from "./DashboardHeader.tsx";
import LoadingSpinner from "./LoadingSpinner.tsx";
import StatBadge from "./StatBadge.tsx";
import StudentCard from "./StudentCard.tsx";
import SearchBar from "./SearchBar.tsx";
import SortControls from "./SortControls.tsx";
import AddStudentForm from "./AddStudentForm.tsx";
import './App.css'


export default function Home() {

    const { students, loading, query, sortBy } = useContext(StudentContext)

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
            <DashboardHeader title="Student Dashboard" tagline="Grades, credits and courses of every student in one place"></DashboardHeader>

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

                        <AddStudentForm></AddStudentForm>

                        <section className="toolbar">
                            <SearchBar></SearchBar>
                            <SortControls></SortControls>
                        </section>

                        <p className="resultInfo">Showing {sortedStudents.length} of {students.length} students</p>

                        {
                            (sortedStudents.length === 0) ? (
                                <p id="students" className="emptyMessage">No student matches "{query}". Try another name or major.</p>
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