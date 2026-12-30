
import React from "react";
import "./App.css";
import { color } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "FUELMORSEL",
    type: "E-COMMERCE / BRAND EXPERIENCE",
    description:
      "A premium plant protein bar website featuring interactive product presentation and modern shopping experiences.",
    tech: "HTML · CSS · JavaScript · Three.js",
    link: "https://amvishnu11.github.io/proteinn/",
  },
  {
    number: "02",
    name: "IMPOSTER GAME",
    type: "INTERACTIVE WEB APPLICATION",
    description:
      "An interactive multiplayer party game featuring player selection, secret words and engaging game mechanics.",
    tech: "HTML · CSS · JavaScript · Bootstrap",
    link: "https://amvishnu11.github.io/imposter/",
  },
  {
    number: "03",
    name: "EXPENSE TRACKER",
    type: "FINANCE MANAGEMENT",
    description:
      "A personal finance application for tracking income, expenses and monthly financial activity.",
    tech: "HTML · CSS · JavaScript",
    link: "https://amvishnu11.github.io/expensee/",
  },
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Git",
  "GitHub",
];

export default function App() {
  return (
    <main>
      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="logo">
          portfolio<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-contact">
          LET'S TALK ↗
        </a>
      </nav>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-top">
          <div className="hero-meta">
            {/* <span>PORTFOLIO / 2026</span> */}
            <span>FULLSTACK DEVELOPER</span>
            <span>KERALA, INDIA</span>
          </div>

          <span className="availability">
            <i></i> AVAILABLE FOR PROJECTS
          </span>
        </div>

        <div className="hero-content">

          <div className="hero-left">
            <span className="eyebrow">HELLO, I'M</span>

            <h1>
              VISHNU<span>.</span>
            </h1>

            <p className="hero-subtitle">
              FULLSTACK DEVELOPER
            </p>

            <div className="hero-description">
              Building digital experiences through
              creative thinking, modern technology
              and thoughtful design.
            </div>

            <a href="#projects" className="explore-link">
              EXPLORE MY WORK <span>↗</span>
            </a>
          </div>

          {/* YOUR ORIGINAL PHOTO */}

          <div className="portrait-area">

            <div className="portrait-glow"></div>

            <img
              src="/vishnu.webp"
              alt="Vishnu K.M. - Fullstack Developer"
              className="portrait"
            />

            <div className="floating-tag tag-one">
              <span className="tag-dot"></span>
              Creative Development
            </div>

            <div className="floating-tag tag-two">
              <span className="tag-dot"></span>
              Fullstack Developer
            </div>

          </div>

          <div className="hero-right">
            <span>01</span>
            <div className="vertical-line"></div>
            <a href="#home" className="active-dot"></a>
            <a href="#about"></a>
            <a href="#skills"></a>
            <a href="#projects"></a>
            <a href="#contact"></a>
            <div className="vertical-line"></div>
            <span>05</span>
          </div>

        </div>

        <div className="hero-bottom">
          <span>DESIGN. DEVELOP. CREATE.</span>
          {/* <a href="#about">SCROLL TO DISCOVER ↓</a>
          <span>V / 2026</span> */}
        </div>

      </section>

      {/* ABOUT */}

      <section className="section about-section" id="about">

        <div className="section-heading">
          <span>01 / ABOUT ME</span>
          <span>GET TO KNOW ME</span>
        </div>

        <div className="about-content">

          <h2>
            MORE THAN
            <br />
            JUST <em>CODE.</em>
          </h2>

          <div className="about-text">
            <span className="small-label">
              WHO I AM
            </span>

            <p>
              I'm Vishnu K.M., a Fullstack Developer
              passionate about building modern,
              responsive and interactive digital
              experiences.
            </p>

            <p>
              I enjoy transforming ideas into
              functional websites through clean
              development, creative design and
              attention to detail.
            </p>

            <div className="about-details">
              <div>
                <span>NAME</span>
                <strong>Vishnu K.M.</strong>
              </div>

              <div>
                <span>ROLE</span>
                <strong>Fullstack Developer</strong>
              </div>

              <div>
                <span>LOCATION</span>
                <strong>Kerala, India</strong>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SKILLS */}

      <section className="section skills-section" id="skills">

        <div className="section-heading">
          <span>02 / EXPERTISE</span>
          <span>MY TECHNOLOGIES</span>
        </div>

        <h2 className="section-title">
          TOOLS OF MY TRADE.
        </h2>

        <p className="section-description">
          Technologies and tools I use to bring
          digital ideas to life.
        </p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={skill}>
              <span>0{index + 1}</span>
              <h3>{skill}</h3>
              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>

      </section>

      {/* PROJECTS */}

      <section className="section projects-section" id="projects">

        <div className="section-heading">
          <span>03 / SELECTED WORK</span>
          <span>MY PROJECTS</span>
        </div>

        <h2 className="section-title">
          IDEAS INTO <em>REALITY.</em>
        </h2>

        <div className="projects-list">

          {projects.map((project) => (
            <article
              className="project-item"
              key={project.number}
            >
              <span className="project-number">
                {project.number}
              </span>

              <div className="project-info">
                <span>{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <small>{project.tech}</small>
              </div>

              <a
                href={project.link}
                className="project-arrow"
                target="_blank"
                rel="noreferrer"
              >
                ↗
              </a>
            </article>
          ))}

        </div>

      </section>

      {/* CONTACT */}

      <section className="section contact-section" id="contact">

        <div className="section-heading">
          <span>04 / CONTACT</span>
          <span>LET'S CONNECT</span>
        </div>

        <span className="small-label">
          HAVE A PROJECT IN MIND?
        </span>

        <h2>
          LET'S MAKE
          <br />
          SOMETHING <em>GREAT.</em>
        </h2>

        <p>
          Have an idea, an opportunity or a project?
          Let's connect and create something meaningful.
        </p>

        <a
          href="mailto:YOUR_EMAIL@gmail.com"
          className="contact-button"
        >
          GET IN TOUCH ↗
        </a>

        <div className="social-links">

          <a
            href="https://github.com/amvishnu11"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB ↗
          </a>

          <a
            href="https://www.linkedin.com/in/vishnu-k-m-99a975376/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN ↗
          </a>

          <a href="mailto:vishnuvisal1100@gmail.com">
            EMAIL ↗
          </a>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="logo">
          VISHNU<span>.</span>
        </a>

        {/* <p>DESIGNED & DEVELOPED BY VISHNU K.M.</p> */}

        <a href="#home">BACK TO TOP ↑</a>

        <span>© {new Date().getFullYear()}</span>
      </footer>

    </main>
  );
}
