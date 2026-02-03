import { useRef } from "react";
import useReveal from "../../hooks/useReveal";

export default function ProjectCard({ title, description, tech }) {
  const ref = useRef();
  useReveal(ref);

  return (
    <div ref={ref} className="project-card reveal">
      <h3>{title}</h3>
      <p className="project-desc">{description}</p>

      <div className="project-tech">
        {tech.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
