import { useState, useEffect } from "react"
import axios from "axios"
import data from "../database.json"
import { CourseContext } from "../context/CourseContext"

export default function CourseProvider({ children }) {
    const [courses, setCourses] = useState(data.courses || [])

    const refreshCourses = async () => {
        try {
            const response = await axios.get('http://localhost:9000/courses')
            setCourses(response.data || [])
        } catch (err) {
            console.warn('Failed to load remote data, using local database.json', err)
        }
    }

    useEffect(() => {
        refreshCourses()
    }, [])

    return (
        <CourseContext.Provider
            value={{
                courses,
                refreshCourses,
            }}>
            {children}
        </CourseContext.Provider>
    )
}

