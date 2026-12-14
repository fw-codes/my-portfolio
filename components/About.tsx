import Image from "next/image"
import { FiExternalLink } from "react-icons/fi"

export default function About() {
  const education = [
    { title: "B.Tech · Computer Engineering", place: "Zakir Husain College of Engineering & Technology, Aligarh Muslim University · Currently pursuing" },
    { title: "Diploma · Information Technology", place: "Women's Polytechnic, Aligarh Muslim University · CPI: 9.6" },
    { title: "Class X", place: "St. Fidelis Senior Secondary School · 95.6%" }
  ]

  const awards = [
    { title: "Lead Ignite Transform (LIT) Scholar · AMU", desc: "Selected for the university scholarship programme." },
    { title: "AMU Dallas Fort Worth Alumni Scholarship · 2025", desc: "Recognised by the AMU Alumni Association of Dallas Fort Worth, USA.", link: "https://drive.google.com/file/d/1xiIvkXjeNDMyzd2hy3ySarImThf2q7yL/view?usp=sharing" },
    { title: "Diploma Rank Holder", desc: "Recognised for academic performance and earned direct admission to B.Tech Computer Engineering at AMU." },
    { title: "Research Publication", desc: "Co-authored research on an aerial photography drone, published in IJIRT.", link: "https://ijirt.org/article?manuscript=167944" },
    { title: "University Merit Scholarship · AMU", desc: "Awarded for academic performance across three diploma years." }
  ]

  return (
    <section id="About" className="about">
      <div className="section-heading"><div><p>THE PERSON BEHIND THE PROJECTS</p><h1>About me<span style={{color:"var(--purple)"}}>.</span></h1></div></div>
      <div className="about-content">
        <div className="about-left">
          <div className="profile-wrapper">
            <Image src="/portfolio.png" alt="Faariah Waseem" width={300} height={400} className="profile-img" />
          </div>
        </div>
        <div className="about-right">
          <p className="about-intro">
            I'm Faariah, a Computer Engineering undergraduate at ZHCET, Aligarh
            Muslim University. I enjoy working at the intersection of software
            development and intelligent systems—from building web applications
            to experimenting with local LLMs and connected hardware.
            <br /><br />
            I learn best by building. I like understanding how each part works,
            solving the messy implementation details, and improving a project
            through iteration. I'm especially interested in AI applications,
            developer tools, backend engineering, and human-computer interaction.
          </p>

          <h3>Experience</h3>
          <div className="experience-card">
            <strong>Junior / Full-Stack Developer Intern · Sofyrus Technologies</strong>
            <p>Worked with JavaScript and developed backend skills with Node.js and Express.js during my internship.</p>
          </div>

          <h3>Education</h3>
          <ul className="edu">{education.map((item) => <li key={item.title}><strong>{item.title}</strong><b>{item.place}</b></li>)}</ul>

          <h3>Achievements & recognition</h3>
          <ul className="awd">{awards.map((award) => (
            <li key={award.title}><strong>{award.title}</strong>{award.desc}{award.link && <a href={award.link} target="_blank" rel="noreferrer" aria-label={`Open ${award.title}`}><FiExternalLink /></a>}</li>
          ))}</ul>
        </div>
      </div>
    </section>
  )
}