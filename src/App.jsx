import { useState, useEffect } from "react";
import "./App.css";
import pinnedRepos from "./data/pinnedRepos.json";
import { engineer, experience, stack, usefulLinks, pipeline } from "./constants";

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [activeSection, setActiveSection] = useState("experience");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = ["experience", "projects", "stack", "links"];
    let cooldown = false;
    const handleWheel = (e) => {
      if (window.innerWidth <= 640) return;
      if (cooldown) return;
      cooldown = true;
      setTimeout(() => { cooldown = false; }, 700);
      setActiveSection((prev) => {
        const idx = sections.indexOf(prev);
        if (e.deltaY > 0 && idx < sections.length - 1) return sections[idx + 1];
        if (e.deltaY < 0 && idx > 0) return sections[idx - 1];
        return prev;
      });
    };
    const handleResize = () => {
      if (window.innerWidth <= 640) setActiveSection("experience");

    };
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div className="container">
      <div className="card">
        <div className="card-topbar">
          <div className="badge-group">
            {engineer.available && (
              <div className="badge avail">Open to work</div>
            )}
            <div className="badge">{engineer.location}</div>
          </div>
          <div className="header-actions">
            <a
              href={engineer.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="resume-tag"
            >
              View Resume 📄
            </a>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </div>
        </div>

        <aside className="sidebar">
          <h1>{engineer.name}</h1>
          <p className="title">{engineer.title}</p>
          <section className="about">
            <p>{engineer.summary}</p>
          </section>
          <div className="skills-pill-container">
            {engineer.stack.map((skill) => (
              <span key={skill} className="skill-pill">
                {skill}
              </span>
            ))}
          </div>
          <nav className="link-list">
            {engineer.links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                <link.icon size={16} />
                {link.name}
                <span className="arrow">↗</span>
              </a>
            ))}
          </nav>
        </aside>

        <main className="main-content">
          {activeSection === "experience" && (
            <div className="section-view">
              <div className="section-label">Experience</div>
              {experience.map((job, i) => (
                <div key={i} className="experience-card">
                  <div className="experience-header">
                    <strong>{job.role}</strong>
                    <span className="experience-period">{job.period}</span>
                  </div>
                  <span className="experience-company">{job.company} · {job.location}</span>
                  <ul className="experience-bullets">
                    {job.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeSection === "projects" && (
            <div className="section-view">
              <div className="now-playing">
                <span className="dot"></span>
                <p>
                  <strong>Currently:</strong> Building <code>next-rag</code> with
                  Next.js 16 & AI SDK
                </p>
              </div>

              <div className="work-highlight">
                <div className="section-label">Pinned Projects</div>
                <div className="project-grid">
                  {pinnedRepos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-box featured"
                    >
                      <div className="project-header">
                        <strong>{repo.name}</strong>
                        {repo.stargazerCount > 0 && (
                          <span className="star-count">★ {repo.stargazerCount}</span>
                        )}
                      </div>
                      {repo.description && <p>{repo.description}</p>}
                      {repo.repositoryTopics.nodes.length > 0 && (
                        <div className="topic-list">
                          {repo.repositoryTopics.nodes.map(({ topic }) => (
                            <span key={topic.name} className="topic-tag">
                              {topic.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pipeline-section">
                {pipeline[0]?.status && (
                  <div className="section-label">{pipeline[0].status}</div>
                )}
                {pipeline.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="pipeline-card"
                  >
                    <div className="pipeline-info">
                      <span className="pipeline-title">{item.title}</span>
                      <span className="pipeline-meta">{item.provider}</span>
                    </div>
                    <span className="status-tag">Plan</span>
                  </a>
                ))}
              </div>
            </div>
          )}
          {activeSection === "stack" && (
            <div className="section-view">
              <div className="section-label">Stack</div>
              <div className="stack-groups">
                {stack.map(({ category, color, items }) => (
                  <div key={category} className="stack-group" style={{ "--category-color": color }}>
                    <span className="stack-category">{category}</span>
                    <div className="stack-pills">
                      {items.map((item) => (
                        <span key={item} className="skill-pill">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeSection === "links" && (
            <div className="section-view">
              <div className="section-label">Useful Links</div>
              {usefulLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="useful-link-card"
                >
                  <div className="pipeline-info">
                    <span className="pipeline-title">{link.title}</span>
                    <span className="pipeline-meta">{link.source}</span>
                  </div>
                  <span className="status-tag">{link.tag}</span>
                </a>
              ))}
            </div>
          )}
        </main>
      </div>

      <nav className="timeline-nav">
        <div className="timeline-line">
          {[
            { id: "experience", label: "Experience" },
            { id: "projects", label: "Projects" },
            { id: "stack", label: "Stack" },
            { id: "links", label: "Links" },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`timeline-dot${activeSection === id ? " active" : ""}`}
              aria-label={label}
            >
              <span className="timeline-dot-label">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;
