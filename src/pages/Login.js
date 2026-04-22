// src/pages/Login.js
import { useState } from "react";
import API from "../api";

export default function Login() {
    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post("/auth/login", form);

            localStorage.setItem("token", res.data.access_token);

            alert("Login successful");
        } catch (err) {
            alert(err.response?.data?.message || "Invalid credentials");
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input name="email" placeholder="Email" onChange={handleChange} />
                <br />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} />
                <br />
                <button type="submit">Login</button>
            </form>
        </div>
    );
}