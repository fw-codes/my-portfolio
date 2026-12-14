type Project = {
  title: string
  tech: string
  image?: string
  label: string
  points: string[]
  live?: string
  github: string
}

const projects: Project[] = [
  {
    title: "Kumo · Local AI Desktop Companion",
    tech: "Electron · React · TypeScript · Ollama · Qwen3",
    label: "AI / DESKTOP APP",
    points: [
      "Building a desktop AI companion with a lightweight floating interface and conversational experience.",
      "Integrated a locally running Qwen3 model through Ollama to explore private, on-device AI interactions.",
      "Developed the application UI with React, Vite, TypeScript and Electron."
    ],
    github: "https://github.com/fw-codes/KUMO-Desktop-AI-Companion"
  },
  {
    title: "PricePilot · Product Research Automation",
    tech: "Python · Selenium · Pandas · OpenPyXL",
    image: "/auto.png",
    label: "PYTHON / AUTOMATION",
    points: [
      "Built a Python web-scraping workflow to collect product titles, prices, ratings and product URLs.",
      "Filters sponsored listings and exports collected results into Excel with clickable product links.",
      "Explored browser automation and structured data extraction to reduce repetitive product research."
    ],
    github: "https://github.com/fw-codes/PricePilot"
  },
  {
    title: "Aerial Photography Drone",
    tech: "Arduino Mega · ESP32-CAM · GPS · Bluetooth",
    image: "/drone.jpeg",
    label: "EMBEDDED / IOT",
    points: [
      "Worked on an aerial photography drone integrating flight-control hardware and embedded components.",
      "Set up ESP32-CAM live video streaming and GPS-based location tracking.",
      "Co-authored a research paper on the project, published in IJIRT."
    ],
    live: "/paper.png",
    github: "https://github.com/fw-codes/Aerial-Photography-Drone"
  },
  {
    title: "BiteFusion · Food Ordering Website",
    tech: "HTML · CSS · JavaScript",
    image: "/website.png",
    label: "WEB DEVELOPMENT",
    points: [
      "Designed and built a responsive food-ordering frontend as a diploma project.",
      "Implemented interactive product browsing, cart and wishlist interactions, dropdowns and coupon UI.",
      "Built the experience using core web technologies without a frontend framework."
    ],
    live: "https://fw-bitefusion.vercel.app/h.html",
    github: "https://github.com/fw-codes/E-commerce-Website"
  }
]

export default function Projects() {
  return (
    <section className="project">
      <div className="section-heading"><div><p>SELECTED WORK · THINGS I'VE BUILT</p><h1>Projects<span style={{color:"var(--purple)"}}>.</span></h1></div></div>
      <div className="project-container">
        {projects.map((project) => (
          <article className="p-box" key={project.title}>
            {project.image ? (
              <div className="project-visual">
                <img src={project.image} alt={project.title} />
                <span className="project-label">{project.label}</span>
              </div>
            ) : (
              <div className="kumo-visual">
                <div className="kumo-cloud" aria-hidden="true">☁</div>
                <div className="kumo-caption">YOUR LOCAL AI COMPANION</div>
                <span className="project-label">{project.label}</span>
              </div>
            )}
            <div className="project-body">
              <h2>{project.title}</h2>
              <p className="project-tech">{project.tech}</p>
              <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <div className="project-links">
                {project.live && <a className="btn" href={project.live} target="_blank" rel="noreferrer">Live / Paper ↗</a>}
                <a className="btn primary" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}