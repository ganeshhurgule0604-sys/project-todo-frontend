// src/api/projectApi.js
import API from "./axios";

export const fetchProjects = () => API.get("/project/list");

export const addProject = (data) =>
    API.post("/project/create", data);

export const editProject = (id, data) =>
    API.patch(`/project/update/${id}`, data);

export const removeProject = (id) =>
    API.delete(`/project/delete/${id}`);