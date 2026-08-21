import { useState, useEffect } from "react";
import axios from "axios";
import { SyllabusContext } from "../context/SyllabusContext";

const API_URL = "http://localhost:9000";

export default function SyllabusProvider({ children }) {
    const [subjects, setSubjects] = useState([]);

    // GET all pets
    const refreshSyllabuses = async () => {
        try {
            const response = await axios.get(`${API_URL}/subjects`);
            setSubjects(response.data);
        } catch (err) {
            console.error("Failed to load subjects:", err);
        }
    };

    // PUT - update pet
    const updateSubjects = async (updatedSubject) => {
        try {
            const response = await axios.put(
                `${API_URL}/subjects/${updatedSubject.id}`,
                updatedSubject
            );

            setSubjects(currentSubjects =>
                currentSubjects.map(s =>
                    String(s.id) === String(updatedSubject.id)
                        ? response.data
                        : s
                )
            );
        } catch (err) {
            console.error("Failed to update subject:", err);
        }
    };

    const login = async (email, password) => {
        try {
            const response = await axios.get(
                `${API_URL}/accounts`,
                {
                    params: {
                        email: email,
                        password: password
                    }
                }
            );

            if (response.data.length === 0) {
                return null;
            }

            return response.data[0];

        } catch (err) {
            console.error("Login failed:", err);
            return null;
        }
    };


    useEffect(() => {
        refreshSyllabuses();
    }, []);

    return (
        <SyllabusContext.Provider
            value={{
                subjects,
                refreshSyllabuses,
                updateSubjects,
                login
            }}
        >
            {children}
        </SyllabusContext.Provider>
    );
}