const groups = [
  { title: "Languages", items: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Frontend", items: ["HTML", "CSS", "React", "Vite", "Three.js"] },
  { title: "Backend & databases", items: ["Node.js", "Express.js", "PHP", "MySQL", "MongoDB"] },
  { title: "AI, data & automation", items: ["Ollama", "LLM integration", "PyTorch", "OpenCV", "Selenium", "Pandas", "OpenPyXL"] },
  { title: "Embedded systems", items: ["Arduino", "ESP32", "GPS modules", "Bluetooth"] },
  { title: "Tools & workflow", items: ["Git", "GitHub", "VS Code", "Figma"] }
]

export default function Skills() {
  return (
    <section className="skills">
      <div className="section-heading"><div><p>TOOLS I WORK WITH</p><h1>My toolkit<span style={{color:"var(--purple)"}}>.</span></h1></div></div>
      <div className="skills-grid">
        {groups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-chips">{group.items.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
          </div>
        ))}
      </div>
      <p className="skills-note">A snapshot of the technologies I've used in projects and coursework. Always learning something new.</p>
    </section>
  )
}