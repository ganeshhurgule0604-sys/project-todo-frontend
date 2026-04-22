// src/pages/ProjectPage.jsx
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import ProjectForm from "../components/ProjectForm";
import ProjectTable from "../components/ProjectTable";
import {
    fetchProjects,
    addProject,
    editProject,
    removeProject,
} from "../api/projectApi";

export default function ProjectPage() {
    useAuth(); // 🔐 protect route

    const [projects, setProjects] = useState([]);
    const [editData, setEditData] = useState(null);

    const loadProjects = async () => {
        const res = await fetchProjects();
        setProjects(res.data.data);
    };

    useEffect(() => {
        loadProjects();
    }, []);

    const handleSubmit = async (data) => {
        if (editData) {
            await editProject(editData.id, data);
        } else {
            await addProject(data);
        }

        setEditData(null);
        loadProjects();
    };

    const handleEdit = (p) => setEditData(p);

    const handleDelete = async (id) => {
        await removeProject(id);
        loadProjects();
    };

    return (
        <div>
            <h2>Project Management</h2>

            <button
                onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                }}
            >
                Logout
            </button>

            <ProjectForm onSubmit={handleSubmit} editData={editData} />

            <hr />

            <ProjectTable
                data={projects}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
}