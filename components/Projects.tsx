type Project = {
  title: string
  tech: string
  gif?: string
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
    title: "Portfolio · Personal Developer Website",
    tech: "Next.js · React · TypeScript · CSS",
    gif: "/portfolio.gif",
    label: "WEB DEVELOPMENT",
    points: [
      "Designed and developed a personal portfolio to present projects, technical skills, research work and experience.",
      "Built a responsive interface with interactive sections and a visual style that reflects my interests.",
      "Continuously updating the site as I learn and build new projects."
    ],
    live: "https://fw-codes.vercel.app",
    github: "https://github.com/fw-codes/my-portfolio"
  },
  {
    title: "PricePilot · Product Research Automation",
    tech: "Python · Selenium · Pandas · OpenPyXL",
    gif: "/auto.gif",
    label: "PYTHON / AUTOMATION",
    points: [
      "Built a Python web-scraping workflow to collect product titles, prices, ratings and product URLs.",
      "Filters sponsored listings and exports collected results into Excel with clickable product links.",
      "Explored browser automation and structured data extraction to make product research less repetitive."
    ],
    github: "https://github.com/fw-codes/PricePilot"
  },
  {
    title: "Aerial Photography Drone",
    tech: "Arduino Mega · ESP32-CAM · GPS · Bluetooth",
    gif: "/drone.gif",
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
    gif: "/web.gif",
    label: "WEB DEVELOPMENT",
    points: [
      "Designed and built a food-ordering frontend as a diploma project using core web technologies.",
      "Implemented interactive product browsing, cart and wishlist interactions, dropdowns and coupon UI.",
      "Focused on responsive layouts, visual details and interactive user experience."
    ],
    live: "https://fw-bitefusion.vercel.app/h.html",
    github: "https://github.com/fw-codes/E-commerce-Website"
  }
]

export default function Projects() {
  return (
    <section className="project">
      <h1 className="project-title">projects <hr /></h1>
      <div className="project-container project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-card-visual">
              {project.gif ? (
                <img src={project.gif} alt={`${project.title} animated preview`} />
              ) : (
                <div className="project-kumo-art" aria-label="Kumo local AI companion preview">
                  <span aria-hidden="true">☁</span>
                  <small>KUMO · YOUR LOCAL AI COMPANION</small>
                </div>
              )}
              <span className="project-card-label">{project.label}</span>
            </div>
            <div className="project-card-body">
              <h2>{project.title}</h2>
              <p className="project-card-tech">{project.tech}</p>
              <ul>
                {project.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <div className="project-card-links">
                {project.live && (
                  <a className="project-card-btn" href={project.live} target="_blank" rel="noreferrer">
                    {project.title.startsWith("Aerial") ? "View Paper ↗" : "Live Site ↗"}
                  </a>
                )}
                <a className="project-card-btn" href={project.github} target="_blank" rel="noreferrer">
                  GitHub Repo ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
