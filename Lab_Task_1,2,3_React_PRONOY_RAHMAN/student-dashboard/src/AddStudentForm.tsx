
import { useContext, useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { StudentContext } from './StudentContext.tsx'
import type { studentObj } from './StudentContext.tsx'
import './App.css'

type formErrors = {
    fullName?: string,
    studentId?: string,
    major?: string,
    gpa?: string,
    avatar?: string
}

export default function AddStudentForm() {

    const { students, addStudent } = useContext(StudentContext)

    const [fullName, setFullName] = useState<string>("")
    const [studentId, setStudentId] = useState<string>("")
    const [major, setMajor] = useState<string>("")
    const [gpa, setGpa] = useState<string>("")
    const [courses, setCourses] = useState<string>("")
    const [avatar, setAvatar] = useState<string>("")
    const [errors, setErrors] = useState<formErrors>({})
    const [successMessage, setSuccessMessage] = useState<string>("")
    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (successMessage === "") {
            return
        }

        function hideMessage() {
            setSuccessMessage("")
        }

        const timer = setTimeout(hideMessage, 3000)

        return () => {
            clearTimeout(timer)
        }
    }, [successMessage])

    function handleNameChange(e: ChangeEvent<HTMLInputElement>) {
        setFullName(e.target.value)
    }
    function handleIdChange(e: ChangeEvent<HTMLInputElement>) {
        setStudentId(e.target.value)
    }
    function handleMajorChange(e: ChangeEvent<HTMLInputElement>) {
        setMajor(e.target.value)
    }
    function handleGpaChange(e: ChangeEvent<HTMLInputElement>) {
        setGpa(e.target.value)
    }
    function handleCoursesChange(e: ChangeEvent<HTMLInputElement>) {
        setCourses(e.target.value)
    }
    function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
        const files = e.target.files

        if (!files || files.length === 0) {
            return
        }

        const file = files[0]

        if (!file.type.startsWith("image/")) {
            setAvatar("")
            setErrors({ ...errors, avatar: "Please choose an image file (JPG or PNG)." })
            return
        }

        if (file.size > 500 * 1024) {
            setAvatar("")
            setErrors({ ...errors, avatar: "Image must be smaller than 500 KB." })
            return
        }

        const reader = new FileReader()

        reader.onload = () => {
            setAvatar(reader.result as string)
        }

        reader.readAsDataURL(file)
        setErrors({ ...errors, avatar: undefined })
    }

    function validate() {
        const newErrors: formErrors = {}

        if (fullName.trim() === "") {
            newErrors.fullName = "Full name is required."
        }

        if (studentId.trim() === "") {
            newErrors.studentId = "Student ID is required."
        } else if (!/^[0-9]+$/.test(studentId.trim())) {
            newErrors.studentId = "Student ID must contain numbers only."
        } else if (students.some((s) => s.id === Number(studentId))) {
            newErrors.studentId = "This Student ID already exists."
        }

        if (major.trim() === "") {
            newErrors.major = "Major is required."
        }

        const gpaNumber = Number(gpa)

        if (gpa.trim() === "") {
            newErrors.gpa = "GPA is required."
        } else if (isNaN(gpaNumber) || gpaNumber < 0 || gpaNumber > 4) {
            newErrors.gpa = "GPA must be a number between 0 and 4.0."
        }

        return newErrors
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const newErrors = validate()
        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) {
            return
        }

        const newStudent: studentObj = { id: Number(studentId), name: fullName.trim(), avatar: avatar, gpa: Number(gpa), major: major.trim(), credits: 0,
            courses: courses.split(",").map((c) => c.trim()).filter((c) => c !== "")
        }

        addStudent(newStudent)

        setFullName("")
        setStudentId("")
        setMajor("")
        setGpa("")
        setCourses("")
        setAvatar("")

        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }

        setSuccessMessage(`${newStudent.name} was added to the dashboard.`)
    }

    return (
        <section id="add-student" className="formCard">
            <h2 className="formTitle">Add a new student</h2>

            <form className="studentForm" onSubmit={handleSubmit} noValidate>

                <div className="formField">
                    <label htmlFor="fullName">Full Name</label>
                    <input id="fullName" className={errors.fullName ? "formInput inputError" : "formInput"} type="text" value={fullName} onChange={handleNameChange}></input>
                    {
                        (errors.fullName) ? (<p className="errorText">{errors.fullName}</p>) : (null)
                    }
                </div>

                <div className="formField">
                    <label htmlFor="studentId">Student ID</label>
                    <input id="studentId" className={errors.studentId ? "formInput inputError" : "formInput"} type="text" inputMode="numeric" value={studentId} onChange={handleIdChange}></input>
                    {
                        (errors.studentId) ? (<p className="errorText">{errors.studentId}</p>) : (null)
                    }
                </div>

                <div className="formField">
                    <label htmlFor="major">Major</label>
                    <input id="major" className={errors.major ? "formInput inputError" : "formInput"} type="text" value={major} onChange={handleMajorChange} ></input>
                    {
                        (errors.major) ? (<p className="errorText">{errors.major}</p>) : (null)
                    }
                </div>

                <div className="formField">
                    <label htmlFor="gpa">GPA</label>
                    <input id="gpa" className={errors.gpa ? "formInput inputError" : "formInput"} type="text" inputMode="decimal" placeholder="0.00 - 4.00" value={gpa} onChange={handleGpaChange}></input>
                    {
                        (errors.gpa) ? (<p className="errorText">{errors.gpa}</p>) : (null)
                    }
                </div>

                <div className="formField fullWidth">
                    <label htmlFor="courses">Courses (comma-separated)</label>
                    <input id="courses" className="formInput" type="text" placeholder="Web Technologies, Data Structures" value={courses} onChange={handleCoursesChange}></input>
                </div>

                <div className="formField fullWidth">
                    <label htmlFor="avatar">Photo (optional)</label>
                    <div className="imageRow">
                        {
                            (avatar !== "") ? (<img className="avatarPreview" src={avatar} alt="Selected student photo"></img>) : (null)
                        }
                        <input id="avatar" ref={fileInputRef} className="fileInput" type="file" accept="image/*" onChange={handleImageChange}></input>
                    </div>
                    {
                        (errors.avatar) ? (<p className="errorText">{errors.avatar}</p>) : (null)
                    }
                </div>

                <button type="submit" className="submitButton">Add Student</button>
            </form>

            {
                (successMessage !== "") ? (
                    <div className="toast" role="status">{successMessage}</div>
                ) : (null)
            }
        </section>
    );
}