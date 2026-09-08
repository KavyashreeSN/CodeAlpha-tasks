import { useEffect, useState } from "react";
import { fetchProjects } from "../api/projects.js";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const data = await fetchProjects();
        if (!ignore) {
          setProjects(data);
          setStatus("success");
        }
      } catch (err) {
        if (!ignore) {
          console.error("Failed to load projects:", err);
          setStatus("error");
        }
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section id="projects" className="section border-b border-ink-border">
      <p className="section-label">03 · Projects</p>

      {status === "loading" && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="card h-56 animate-pulse bg-ink-raised" />
          ))}
        </div>
      )}

      {status === "error" && (
        <div className="mt-6 rounded-xl border border-ink-border bg-ink-surface p-8 text-center">
          <p className="text-muted">
            Couldn't load projects right now. Make sure the backend API is
            running and reachable.
          </p>
        </div>
      )}

      {status === "success" && projects.length === 0 && (
        <div className="mt-6 rounded-xl border border-ink-border bg-ink-surface p-8 text-center">
          <p className="text-muted">
            No projects yet — add one via the API to see it appear here.
          </p>
        </div>
      )}

      {status === "success" && projects.length > 0 && (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project._id} project={project} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}
