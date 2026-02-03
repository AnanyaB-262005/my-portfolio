import { useEffect, useState } from "react";
import linkedin from "../../assets/icons/linkedin.svg";
import github from "../../assets/icons/github.svg";
import gmail from "../../assets/icons/gmail.svg";

const roles = [
  "Aspiring Software Engineer",
  "Data Science Enthusiast",
  "Machine Learning Enthusiast",
  "Web Developer"
];

export default function HeroText() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const typing = setTimeout(() => {
      setText(roles[roleIndex].slice(0, charIndex + 1));
      setCharIndex(charIndex + 1);

      if (charIndex === roles[roleIndex].length) {
        setTimeout(() => {
          setCharIndex(0);
          setText("");
          setRoleIndex((roleIndex + 1) % roles.length);
        }, 1200);
      }
    }, 90);

    return () => clearTimeout(typing);
  }, [charIndex, roleIndex]);

  return (
    <>
      <h1>
        Hello, It's Me <br />
        <span style={{ color: "#38bdf8" }}>ANANYA.B</span>
      </h1>

      {/* ANIMATED ROLE */}
      <h2 className="hero-role">
        {text}
        <span className="cursor">|</span>
      </h2>

      <p>
        Computer Science Engineering professional focused on building
        data-driven systems, scalable web applications, and intelligent
        solutions with real-world impact.
      </p>

      {/* ACTIONS */}
      <div className="hero-actions">
        <div className="hero-socials">
          <a href="https://www.linkedin.com/in/1ananya" target="_blank" rel="noreferrer">
            <img src={linkedin} alt="LinkedIn" />
          </a>

          <a href="https://github.com/AnanyaB-262005" target="_blank" rel="noreferrer">
            <img src={github} alt="GitHub" />
          </a>

          <a href="mailto:ananyaa962@gmail.com">
            <img src={gmail} alt="Gmail" />
          </a>
        </div>

        <a href="/ANANYA.pdf" download className="hero-btn">
          Download CV
        </a>
      </div>
    </>
  );
}
