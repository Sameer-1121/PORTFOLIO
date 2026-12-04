import { useCallback, useEffect, useState } from "react";
import SectionHead from "./SectionHead.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";
import { API } from "../config.js";

export default function Missions() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    fetch(`${API}/api/projects`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => { setProjects(data); setStatus("ok"); })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <section id="missions" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead num="02" title="Missions" />
        {status === "loading" && <p className="font-cond uppercase tracking-widest text-mute">Loading missions...</p>}
        {status === "error" && <p className="font-cond uppercase tracking-widest text-val">Could not reach the server. Is the backend running?</p>}
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(290px,1fr))]">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} index={i} project={p} onOpen={setOpen} />
          ))}
        </div>
      </div>
      {open && <ProjectModal project={open} index={projects.indexOf(open)} onClose={close} />}
    </section>
  );
}