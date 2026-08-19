import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import CourseList from "./components/CourseList";
import CourseDetail from "./components/CourseDetail";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/course" element={<CourseList />} />
                <Route path="/detail/:id" element={<CourseDetail />} />
                <Route path="/" element={<Navigate to="/course" replace />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App;