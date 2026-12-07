
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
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
    name: "John Doe",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    gpa: 3.8,
    major: "Computer Science",
    credits: 120,
    courses: ["CS101", "CS102", "CS103"]
}

const student2: studentObj = {
    id: 2,
    name: "Jane Smith",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    gpa: 3.9,
    major: "Electrical Engineering",
    credits: 130,
    courses: ["EE201", "EE202", "EE203"]
}

const student3: studentObj = {
    id: 3,
    name: "Alice Johnson",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    gpa: 3.7,
    major: "Mechanical Engineering",
    credits: 110,
    courses: ["ME301", "ME302", "ME303"]
}

const student4: studentObj = {
    id: 4,
    name: "Bob Brown",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    gpa: 3.6,
    major: "Civil Engineering",
    credits: 100,
    courses: ["CE401", "CE402", "CE403"]
}

const studentArr: studentObj[] = [student1, student2, student3, student4]


export default function Home() {    
    return (
        <div>
            <h1>Student Dashboard</h1>

            <CourseTag courseName="Computer Science" color="tomato"></CourseTag>
            <CourseTag courseName="Electrical Engineering" color="hotpink"></CourseTag>

            <StatBadge label="GPA :" value={3.8}></StatBadge>
            <StatBadge label = "total Students: " value={studentArr.length}></StatBadge>


        </div>

    )
}