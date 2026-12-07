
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

                        <section id="students" className="cardGrid">
                            {
                                students.map((s, index) => (
                                    <StudentCard
                                        key={index}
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
                    </>
                )
            }
        </div>
    );
}