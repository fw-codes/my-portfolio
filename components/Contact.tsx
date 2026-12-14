import { FaDownload, FaEnvelopeOpen } from "react-icons/fa"
import { FaLinkedin, FaGithub } from "react-icons/fa6"

export default function Contact() {
  return (
    <section className="contact">
      <div className="section-heading"><div><p>HAVE AN IDEA OR OPPORTUNITY?</p><h1>Let's connect<span style={{color:"var(--purple)"}}>.</span></h1></div></div>
      <div className="contact-card">
        <p className="eyebrow">OPEN TO INTERNSHIPS · PROJECTS · COLLABORATIONS</p>
        <h2 className="big">Code. Create.<br />Keep exploring.</h2>
        <p>
          I'm always happy to connect with people working on interesting
          technology, AI, software engineering and research. If something
          here caught your eye, let's talk.
        </p>
        <div className="contact-actions">
          <a className="btn primary" href="mailto:faariahwaseem@gmail.com">Email me <FaEnvelopeOpen /></a>
          <a className="btn" href="/Faariah_Resume.pdf" target="_blank" rel="noreferrer">Résumé <FaDownload /></a>
        </div>
        <div className="last-icons">
          <a href="https://www.linkedin.com/in/faariah-waseem" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin color="#0A66C2" /></a>
          <a href="https://github.com/fw-codes" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
        </div>
      </div>
    </section>
  )
}