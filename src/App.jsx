function App() {
  return (
    <>
      <header className="navbar">
        <div className="navbar__logo">Sintia P. Diaz</div>
        <nav>
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="section section--hero">
          <p className="hero__eyebrow">Software Developer • CS @ SFSU</p>
          <h1>Hi, I’m Sintia. I build user-focused software.</h1>
          <p>
            I am a Computer Science student with a background in family
            counseling, focused on building apps that support students,
            families, and communities.
          </p>
          <div className="hero__buttons">
            <a href="#projects" className="btn">
              View Projects
            </a>
            <a
              href="/Sintia_Placencia_Diaz_Resume.pdf"
              className="btn btn--secondary"
              target="_blank"
            >
              Download Resume
            </a>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <p>Here are some things I’ve been working on.</p>

          <div className="projects__grid">
            <article className="project-card">
              <h3>TutorLink – Student Tutoring Platform</h3>
              <p>
                Full-stack web app where students can find and book tutoring
                sessions by course and department.
              </p>
              <p className="project-card__tech">
                Tech: React, Node.js, Express, PostgreSQL
              </p>
              <div className="project-card__links">
                <a
                  href="https://github.com/your-username/tutorlink"
                  target="_blank"
                >
                  GitHub
                </a>
                {/* <a href="https://your-demo-url.com" target="_blank">
                  Live Demo
                </a> */}
              </div>
            </article>

            <article className="project-card">
              <h3>Fitness Tracker Dashboard</h3>
              <p>
                Tracks runs, distance, and BMI over time with simple charts and
                progress insights.
              </p>
              <p className="project-card__tech">
                Tech: React, Chart.js, Node.js
              </p>
              <div className="project-card__links">
                <a
                  href="https://github.com/your-username/fitness-tracker"
                  target="_blank"
                >
                  GitHub
                </a>
              </div>
            </article>

            {/* Add more projects here as you build them */}
          </div>
        </section>

        <section id="about" className="section section--alt">
          <h2>About</h2>
          <p>
            I’m a junior Computer Science student at San Francisco State
            University and a former Family Counselor in the Bay Area. My
            experience supporting vulnerable children and families shapes how I
            design and build software: I care about clarity, accessibility, and
            real-world impact, not just code that compiles.
          </p>
          <p>
            I enjoy working with Java, C++, JavaScript, React, Node.js, and SQL,
            and I’m especially interested in full-stack development and
            human-centered applications.
          </p>
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <p>
            I’m currently looking for software development internships and
            entry-level roles.
          </p>
          <p>
            You can reach me at{" "}
            <a href="mailto:your.email@example.com">your.email@example.com</a>{" "}
            or connect with me on{" "}
            <a
              href="https://www.linkedin.com/in/your-linkedin"
              target="_blank"
            >
              LinkedIn
            </a>
            .
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Sintia Plasencia Diaz</p>
      </footer>
    </>
  );
}

export default App;
