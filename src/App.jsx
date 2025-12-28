import profile from "./assets/profile.jpeg";

function App() {
  return (
    <>
      {/* HERO SECTION */}
      <header className="hero fade-in">
        <div className="hero-content">
          <img
            src={profile}
            alt="Pradhiksha M"
            className="profile"
          />

          <h1 className="name">Pradhiksha M</h1>

          <p className="role">Web Developer | React Enthusiast</p>

          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="btn">View Resume</button>
          </a>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="fade-in">
        <h2>About Me</h2>
        <p>
          I am a passionate Computer Science and Business Systems student
          with strong problem-solving skills and a keen interest in
          building real-world web applications using modern technologies.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="fade-in">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Python</span>
          <span>MySQL</span>
          <span>C</span>
          <span>C++</span>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="fade-in">
        <h2>Projects</h2>
        <ul className="grid">
          <li>
            <b>Hand Gesture Recognition</b> – Developed a system for
            recognizing hand gestures using machine learning techniques.
          </li>
          <li>
            <b>Financial Portfolio Management System</b> – Designed and
            implemented a platform to manage investments efficiently.
          </li>
          <li>
            <b>IoT-Based Smart Crop Monitoring System</b> – Presented a
            paper on smart agriculture using IoT technologies.
          </li>
        </ul>
      </section>

      {/* INTERNSHIP */}
      <section className="fade-in">
        <h2>Internship</h2>
        <p>
          <b>Titan Company Ltd, Bangalore (June 2025)</b>
          <br />
          Worked on Django-based backend systems and responsive frontend
          interfaces to improve overall user experience.
        </p>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="fade-in">
        <h2>Achievements</h2>
        <ul className="grid">
          <li>Presented Hand Gesture Recognition research paper</li>
          <li>Presented IoT-Based Smart Crop Monitoring paper</li>
          <li>Participated in Cybersecurity Workshop using Raspberry Pi</li>
        </ul>
      </section>

      {/* CONTACT */}
      <section id="contact" className="fade-in">
        <h2>Contact</h2>
        <p><b>Phone:</b> 9789781434</p>
        <p><b>Email:</b> pradhikshamuthukumar@gmail.com</p>
        <p><b>LinkedIn:</b> linkedin.com/in/pradhiksha</p>
      </section>

      {/* FOOTER */}
      <footer>
        © 2025 Pradhiksha M | All Rights Reserved
      </footer>
    </>
  );
}

export default App;
