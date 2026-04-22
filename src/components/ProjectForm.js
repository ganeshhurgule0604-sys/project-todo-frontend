// src/components/ProjectForm.jsx
import { useEffect, useState } from "react";

export default function ProjectForm({ onSubmit, editData }) {
    const [form, setForm] = useState({
        name: "",
        location: "",
        status: "ACTIVE",
        description: "",
    });

    useEffect(() => {
        if (editData) setForm(editData);
    }, [editData]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = (e) => {
        e.preventDefault();
        onSubmit(form);
        setForm({ name: "", location: "", status: "ACTIVE", description: "" });
    };

    return (
        <form onSubmit={submit}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
            <input name="location" value={form.location} onChange={handleChange} placeholder="Location" />

            <select name="status" value={form.status} onChange={handleChange}>
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
            </select>

            <textarea name="description" value={form.description} onChange={handleChange} />

            <button type="submit">{editData ? "Update" : "Create"}</button>
        </form>
    );
}