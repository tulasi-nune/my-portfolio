
import { useState } from "react";
import "./App.css";

const profile = {
  name: "Nune Lakshmi Tulasi",
  role: "Software Engineer",
  email: "luckynune824@gmail.com",
  phone: "8309832337",
  location: "Ramannapalem, Vemsoor Mandal, Khammam District",
  github: "https://github.com/tulasi-nune",
  linkedin: "https://www.linkedin.com/in/nune-lakshmi-tulasi-3ab65230a/",
};

const skills = [
  { title: "Programming", items: ["C", "Python", "Java", "JavaScript"] },
  { title: "Frontend Development", items: ["HTML", "CSS", "React"] },
  { title: "Database", items: ["Oracle SQL"] },
  { title: "Data & Tools", items: ["Excel", "Power BI"] },
];

const projects = [
  {
    number: "01",
    title: "Smart Vehicle Parking Management",
    description:
      "A software project focused on managing vehicle parking information and making the parking process more organized.",
    technologies: ["Python", "Software Development"],
  },
  {
    number: "02",
    title: "To-Do Task Manager",
    description:
      "A web application for creating, updating, completing, and managing daily tasks.",
    technologies: ["React", "Flask", "SQLite"],
  },
  {
    number: "03",
    title: "Food Swift",
    description:
      "A food ordering and delivery web application with a user-friendly interface and backend integration.",
    technologies: ["React", "Django", "Python"],
  },
  {
    number: "04",
    title: "PCOS Risk Predictor",
    description:
      "An AI and machine learning project designed to predict PCOS risk using health-related input data.",
    technologies: ["Python", "Machine Learning", "Streamlit"],
  },
];

const education = [
  {
    course: "B.Tech – Computer Science and Engineering",
    institution: "Kodad Institute of Technology and Science (KITS)",
    period: "2023 – 2027",
    result: "Currently Pursuing",
  },
  {
    course: "Intermediate",
    institution: "MJPTBCWRJC, Aswaraopet",
    period: "2021 – 2023",
    result: "88%",
  },
  {
    course: "SSC",
    institution: "ZPH School, Adasarlapadu",
    period: "2020 – 2021",
    result: "Completed",
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        LT<span>.</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        {["Home", "About", "Skills", "Projects", "Education", "Contact"].map(
          (item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          )
        )}
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <p className="availability">
          <span className="status-dot"></span> AVAILABLE FOR OPPORTUNITIES
        </p>

        <p className="intro-label">Hello, I'm</p>

        <h1>
          Nune Lakshmi <span>Tulasi</span>
        </h1>

        <h2>Software Engineer</h2>

        <p className="hero-description">
          I enjoy building useful applications, exploring new technologies,
          and solving problems through code. I am passionate about software
          development and continuously improving my technical skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            Explore My Work ↗
          </a>
          <a href="#contact" className="btn secondary-btn">
            Let's Connect
          </a>
        </div>

        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>
        <div className="monogram">LT</div>
        <div className="floating-tag tag-one">Software Development</div>
        <div className="floating-tag tag-two">Learning · Building · Growing</div>
      </div>

      <a href="#about" className="scroll-down">
        SCROLL TO EXPLORE ↓
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="section-heading">
        <p className="eyebrow">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-card">
        <div className="about-mark">LT.</div>
        <div>
          <h3>Turning ideas into meaningful solutions.</h3>
          <p>
            I am Nune Lakshmi Tulasi, a Computer Science and Engineering
            student with a strong interest in software engineering and
            frontend development. I enjoy learning programming languages,
            developing web applications, and exploring how technology can
            solve real-world problems.
          </p>
          <p>
            I have been developing my skills in C, Python, Java, web
            technologies, databases, and data tools. I believe in continuous
            learning, practical experience, and improving step by step as a
            developer.
          </p>
          <p>
            My goal is to grow as a software engineer and contribute to
            building useful, reliable, and user-friendly applications.
          </p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <p className="eyebrow">WHAT I WORK WITH</p>
        <h2>Technical <span>Skills</span></h2>
        <p className="section-subtitle">
          Technologies and tools I am learning and working with.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((group, index) => (
          <div className="skill-card" key={group.title}>
            <span className="card-number">0{index + 1}</span>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p className="eyebrow">SOME THINGS I'VE WORKED ON</p>
        <h2>Featured <span>Projects</span></h2>
        <p className="section-subtitle">
          A selection of academic and practical projects.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-symbol">↗</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="skill-tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <a
              className="project-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub Profile ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <div className="section-heading">
        <p className="eyebrow">MY ACADEMIC BACKGROUND</p>
        <h2>My <span>Education</span></h2>
      </div>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-item" key={item.course}>
            <div className="timeline-dot"></div>
            <div className="education-card">
              <span className="education-period">{item.period}</span>
              <h3>{item.course}</h3>
              <p>{item.institution}</p>
              <span className="education-result">{item.result}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Certificates() {
  return (
    <section className="section" id="certificates">
      <div className="section-heading">
        <p className="eyebrow">CONTINUOUS LEARNING</p>
        <h2>Certificates & <span>Achievements</span></h2>
      </div>

      <div className="simple-card">
        <h3>Always learning something new.</h3>
        <p>
          Certificates and achievements will be added here as they are
          completed. Visit my LinkedIn profile for professional updates.
        </p>
        <a
          className="text-link"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          Visit LinkedIn ↗
        </a>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section className="section resume-section" id="resume">
      <div className="resume-card">
        <p className="eyebrow">WANT TO KNOW MORE?</p>
        <h2>Let's take a look at my <span>Resume.</span></h2>
        <p>
          Download my resume to learn more about my education, technical
          skills, and projects.
        </p>
        <a
          className="btn primary-btn"
          href="/Lakshmi-Tulasi-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Download Resume ↓
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2>Let's <span>Connect</span></h2>
        <p className="section-subtitle">
          Have an opportunity or want to discuss technology? Feel free to
          reach out.
        </p>
      </div>

      <div className="contact-grid">
        <a className="contact-card" href={`mailto:${profile.email}`}>
          <span className="contact-icon">✉</span>
          <span className="contact-label">EMAIL</span>
          <strong>{profile.email}</strong>
        </a>

        <a className="contact-card" href={`tel:${profile.phone}`}>
          <span className="contact-icon">☎</span>
          <span className="contact-label">PHONE</span>
          <strong>{profile.phone}</strong>
        </a>

        <div className="contact-card">
          <span className="contact-icon">⌖</span>
          <span className="contact-label">LOCATION</span>
          <strong>{profile.location}</strong>
        </div>

        <a
          className="contact-card"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <span className="contact-icon">in</span>
          <span className="contact-label">LINKEDIN</span>
          <strong>Connect with me ↗</strong>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">LT<span>.</span></a>
      <p>Designed and built by {profile.name}.</p>
      <p>© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
