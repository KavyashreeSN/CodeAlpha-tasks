import api from "./axios.js";

// Fetch all projects from the backend
export const fetchProjects = async () => {
  const { data } = await api.get("/projects");
  return data.data;
};

// The functions below aren't wired into the UI yet, but are here so the
// frontend can manage projects end-to-end (e.g. from a future admin page)
// without adding new files later.

export const createProject = async (project) => {
  const { data } = await api.post("/projects", project);
  return data.data;
};

export const updateProject = async (id, project) => {
  const { data } = await api.put(`/projects/${id}`, project);
  return data.data;
};

export const deleteProject = async (id) => {
  const { data } = await api.delete(`/projects/${id}`);
  return data.data;
};
