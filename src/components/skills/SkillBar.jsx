import { useEffect, useRef, useState } from "react";
import useReveal from "../../hooks/useReveal";

export default function SkillBar({ skill, percentage, color, description, timeline }) {
  const barRef = useRef();
  const [visible, setVisible] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setWidth(percentage);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [percentage]);

  return (
    <div
      ref={barRef}
      className={`skill-bar reveal ${visible ? "visible" : ""}`}
    >
      <div className="skill-header">
        <span>{skill}</span>
        <span>{percentage}% • {timeline}</span>
      </div>

      <div className="bar-bg">
        <div
          className="bar-fill"
          style={{ width: visible ? `${width}%` : "0%", background: color }}
        />
      </div>

      <p className="skill-desc">{description}</p>
    </div>
  );
}
