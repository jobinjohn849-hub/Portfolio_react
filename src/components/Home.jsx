
import {
  FaGithub,
  FaLinkedin,
  FaDownload
} from 'react-icons/fa';

function Home() {
  return (
    <section className="home" id="home">

      <div className="home-content">
        <h3>Hello, I'm</h3>

        <h1>
          Jobin <span>John</span>
        </h1>

        <h3>Frontend Developer</h3>

        <p>
          I'm a BCA graduate and aspiring Full Stack Developer.
          I enjoy creating modern, responsive and user-friendly
          websites using React, JavaScript, HTML and CSS.
        </p>

        <div className="home-buttons">
          <a href="#contact" className="btn">
            Hire Me
          </a>

          <a href="/Jobin-John-CV.pdf" download className="btn btn-outline">
            <FaDownload /> Download CV
          </a>
        </div>

        <div className="social-icons">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      <div className="home-image">
        <img src="/profile.jpg" alt="Jobin John" />
      </div>

    </section>
  );
}

export default Home;
