
import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">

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

      <p>
        Copyright © 2026 <span>Jobin John</span>.
        All Rights Reserved.
      </p>

      <p>
        Designed and Developed by Jobin John
      </p>

      <a href="#home" className="back-to-top" aria-label="Back to top">
        <FaArrowUp />
      </a>

    </footer>
  );
}

export default Footer;
