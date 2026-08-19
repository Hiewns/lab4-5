import { useContext } from "react"
import { CourseContext } from "../context/CourseContext"

export const useCourse = () => {
    const context = useContext(CourseContext)

    if(!context)
        throw new Error('useCourse must be used inside ProjectContext')
    return context
}