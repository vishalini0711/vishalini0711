import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaUser,
  FaBriefcase,
  FaProjectDiagram,
  FaEnvelope,
} from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      <nav className={`sidebar ${open ? "active" : ""}`}>
        <ul>
          <li>
            <a href="#home" onClick={closeMenu}>
              <FaHome />
              <span>Home</span>
            </a>
          </li>

          <li>
            <a href="#about" onClick={closeMenu}>
              <FaUser />
              <span>About</span>
            </a>
          </li>

          <li>
            <a href="#experience" onClick={closeMenu}>
              <FaBriefcase />
              <span>Experience</span>
            </a>
          </li>

          <li>
            <a href="#projects" onClick={closeMenu}>
              <FaProjectDiagram />
              <span>Projects</span>
            </a>
          </li>

          <li>
            <a href="#contact" onClick={closeMenu}>
              <FaEnvelope />
              <span>Contact</span>
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}