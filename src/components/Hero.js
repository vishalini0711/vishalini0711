import { FaGithub, FaGitHub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >

        <h1>
          I'm <span>VISHALINI AJ.</span>
        </h1>

        <p>
          JAVA FULL STACK DEVELOPER
        </p>

        <div className="hero-buttons">
          <a href="#about">MORE ABOUT ME</a>
        </div>

       <div className="socials">

  <a
    href="https://www.linkedin.com/in/your-linkedin-id"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://github.com/vishalini0711?tab=repositories"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub />
  </a>

</div>

      </motion.div>

    </section>
  );
}