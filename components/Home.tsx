"use client"

import Three from "./Three"
import { useEffect, useState } from "react"

export default function Home() {
  const roles = ["Computer Engineering Student", "Full-Stack Developer", "AI & LLM Explorer"]
  const [text, setText] = useState("")
  const [roleIndex, setRoleIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const delay = deleting ? 55 : 105
    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        window.setTimeout(() => setDeleting(true), 1000)
        return
      }
      if (deleting && text === "") {
        setDeleting(false)
        setRoleIndex((index) => (index + 1) % roles.length)
        return
      }
      setText(current.substring(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, deleting, roleIndex])

  return (
    <main>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">HELLO WORLD · WELCOME TO MY SPACE</p>
          <p className="hi">Hi, I'm</p>
          <h1>Faariah <span>Waseem.</span></h1>
          <p className="role"><span>{text}</span><span className="cursor" /></p>
          <p className="intro">
            I build thoughtful software, experiment with AI, and enjoy turning
            curious ideas into things people can actually use. Currently pursuing
            Computer Engineering at ZHCET, Aligarh Muslim University.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="/Projects">Explore my work <span>↗</span></a>
            <a className="btn" href="/Faariah_Resume.pdf" target="_blank" rel="noreferrer">View résumé ↗</a>
          </div>
          <div className="hero-meta">
            <span>Computer Engineering · AMU</span>
            <span>Building & learning</span>
          </div>
        </div>
        <div className="sprite" aria-label="Animated 3D portfolio companion">
          <Three />
        </div>
      </section>
    </main>
  )
}