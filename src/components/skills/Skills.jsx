import { useState } from "react";
import SkillBar from "./SkillBar";
import "./skills.css";

export default function Skills() {
  const [activeTab, setActiveTab] = useState("data");

  const skillsData = {
    data: [
      {
        skill: "Python • Data Science",
        percentage: 80,
        color: "linear-gradient(90deg,#e5e7eb,#9ca3af,#e5e7eb)",
        description: "Data processing, Analysis, EDA"
       
      },
      {
        skill: "Machine Learning • Predictive Modeling",
        percentage: 80,
        color: "linear-gradient(90deg,#d1d5db,#9ca3af,#d1d5db)",
        description: "Predictive Analytics, Statistical Modeling, Feature Engineering, Model Optimization,NLP"
      },
        {
        skill: "Data Visualization • Interactive Dashboards",
        percentage: 70,
        color: "linear-gradient(90deg,#e5e7eb,#9ca3af,#e5e7eb)",
        description: " Geospatial and Time-series Visualizations"
       
      },
      {
        skill: "SQL • Data Querying",
        percentage: 75,
        color: "linear-gradient(90deg,#f1f5f9,#94a3b8,#f1f5f9)",
        description: "Data Modelling , Query Translation, Performance Communication "
      }
    ],

    web: [
      {
        skill: "HTML|CSS|JavaScript • Frontend Engineering",
        percentage: 90,
        color: "linear-gradient(90deg,#f8fafc,#cbd5e1,#f8fafc)"
      },
        {
        skill: "React • Framework",
        percentage: 70,
        color: "linear-gradient(90deg,#e5e7eb,#9ca3af,#e5e7eb)"
      },
      {
        skill: "Supabase • Backend Engineering",
        percentage: 70,
        color: "linear-gradient(90deg,#e5e7eb,#9ca3af,#e5e7eb)"
      },
       {
        skill: "Full-Stack Web Development",
        percentage: 80,
        color: "linear-gradient(90deg,#e5e7eb,#9ca3af,#e5e7eb)"
      }
    ],
     
    tools: [
      {
        skill: "Dev & Version Control",
        percentage: 80,
        color: "linear-gradient(90deg,#e5e7eb,#bfc5cc,#e5e7eb)",
        description: "VS Code , Jupyter Notebook, Git, GitHub"
      },
      {
        skill: "Deployment",
        percentage: 75,
        color: "linear-gradient(90deg,#f1f5f9,#94a3b8,#f1f5f9)",
        description: "Streamlit ,Flask , Netlify"
      },
         {
        skill: "Database",
        percentage: 70,
        color: "linear-gradient(90deg,#f1f5f9,#94a3b8,#f1f5f9)",
        description: "MySQL, Supabase, MongoDB"
      }
    ]
  };

  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">Skills</h2>

      <div className="skills-tabs">
        <button
          className={activeTab === "data" ? "active" : ""}
          onClick={() => setActiveTab("data")}
        >
          Data
        </button>
        <button
          className={activeTab === "web" ? "active" : ""}
          onClick={() => setActiveTab("web")}
        >
          Web
        </button>
        <button
          className={activeTab === "tools" ? "active" : ""}
          onClick={() => setActiveTab("tools")}
        >
          Tools
        </button>
      </div>

      <div className="skills-wrapper">
        {skillsData[activeTab].map((skill, index) => (
          <SkillBar key={index} {...skill} />
        ))}
      </div>
    </section>
  );
}
