
import PropTypes from 'prop-types'
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { StudentContext } from "./StudentContext.tsx";
import type { studentObj } from "./StudentContext.tsx";

import img1 from "./img/1.jpeg";
import img2 from "./img/2.jpeg";
import img3 from "./img/3.jpeg";
import img4 from "./img/4.jpeg";
import img5 from "./img/5.jpeg";
import img6 from "./img/6.jpeg"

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

interface studentProviderProps {
    children: ReactNode
}

export default function StudentProvider({ children }: studentProviderProps) {

    const [students, setStudents] = useState<studentObj[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [query, setQuery] = useState<string>("")
    const [sortBy, setSortBy] = useState<string>("default")
    const [favoriteIds, setFavoriteIds] = useState<number[]>([])

    useEffect(() => {
        function loadStudents() {
            const savedStudents = localStorage.getItem("students")

            if (savedStudents) {
                setStudents(JSON.parse(savedStudents))
            } else {
                setStudents(studentArr)
            }

            setLoading(false)
        }

        const timer = setTimeout(loadStudents, 1200)

        return () => {
            clearTimeout(timer)
        }
    }, [])

    useEffect(() => {
        if (!loading) {
            localStorage.setItem("students", JSON.stringify(students))
        }
    }, [students, loading])

    function toggleFavorite(id: number) {
        if (favoriteIds.includes(id)) {
            setFavoriteIds(favoriteIds.filter((favId) => favId !== id))
        } else {
            setFavoriteIds([...favoriteIds, id])
        }
    }

    function addStudent(student: studentObj) {
        setStudents([...students, student])
    }

    function removeStudent(id: number) {
        setStudents(students.filter((s) => s.id !== id))
        setFavoriteIds(favoriteIds.filter((favId) => favId !== id))
    }

    return (
        <StudentContext.Provider
            value={{
                students,
                loading,
                query,
                setQuery,
                sortBy,
                setSortBy,
                favoriteIds,
                toggleFavorite,
                addStudent,
                removeStudent
            }}
        >
            {children}
        </StudentContext.Provider>
    );
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired
}