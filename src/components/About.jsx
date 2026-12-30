
function About() {
  return (
    <section className="about" id="about">

      <h2 className="section-title">
        About <span>Me</span>
      </h2>

      <div className="about-container">

        <div className="about-image">
          <img src="/profile.jpg" alt="Jobin John" />
        </div>

        <div className="about-content">
          <h3>
            Frontend <span>Developer</span>
          </h3>

          <p>
            Hello! I'm Jobin John, a BCA graduate with an interest
            in web development and modern technologies.
          </p>

          <p>
            I have experience working with HTML, CSS, JavaScript,
            React and Python. I enjoy developing responsive
            applications and learning new technologies.
          </p>

          <p>
            My goal is to become a skilled Full Stack Developer
            and build useful applications that solve real-world
            problems.
          </p>

          <a href="#contact" className="btn">
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;
