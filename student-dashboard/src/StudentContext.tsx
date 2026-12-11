
import { createContext } from "react"
export type studentObj = {
    id: number,
    name: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: string[]
}

export type studentContextType = {
    students: studentObj[],
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sortBy: string,
    setSortBy: (value: string) => void,
    favoriteIds: number[],
    toggleFavorite: (id: number) => void,
    addStudent: (student: studentObj) => void,
    removeStudent: (id: number) => void
}

export const StudentContext = createContext<studentContextType>({
    students: [],
    loading: true,
    query: "",
    setQuery: () => { },
    sortBy: "default",
    setSortBy: () => { },
    favoriteIds: [],
    toggleFavorite: () => { },
    addStudent: () => { },
    removeStudent: () => { }
})