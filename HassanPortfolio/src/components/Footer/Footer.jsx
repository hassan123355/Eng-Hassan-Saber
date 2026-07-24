import "./Footer.css";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" data-aos="fade-up">

      <h2>Hassan Saber</h2>

      <p>Cyber Security Student</p>

      <div className="footer-icons">

        <a
          href="https://github.com/hassan123355"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://wa.me/201027902177"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp />
        </a>

      </div>

      <p className="copy">
        © 2026 Hassan Saber. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;