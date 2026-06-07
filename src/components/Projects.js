export default function Projects() {
  return (
    <section id="projects" className="projects">

      <h2>PROJECTS</h2>

      {/* Project 1 */}

      <div className="project-card">
        <h3>Student Gamification Platform</h3>

        <p>
          Developed a Student Gamification System to improve student engagement
          and motivation by integrating game-like elements such as points,
          badges, and leaderboards into the learning process.
        </p>

        <ul>
          <li>Implemented course enrollment, assignment submission, score tracking, and leaderboard ranking.</li>
          <li>Developed RESTful APIs using Spring Boot for students, courses, assignments, and rewards.</li>
          <li>Integrated MySQL for student progress, scores, and achievement management.</li>
          <li>Built separate dashboards for Admin and Students.</li>
          <li>Applied microservices concepts using Course Service, Student Service, and Assignment Service.</li>
        </ul>

        <div className="tech-stack">
          <strong>Technologies:</strong> Java, Spring Boot, Spring Data JPA,
          MySQL, REST APIs, GitHub
        </div>
      </div>

      {/* Project 2 */}

      <div className="project-card">
        <h3>Retail Banking System</h3>

        <p>
          Developed and enhanced core banking modules including Error
          Maintenance, Product Maintenance, and PFM Goals Creation.
        </p>

        <ul>
          <li>Implemented Maker-Checker workflow with multi-level authorization.</li>
          <li>Designed and developed REST APIs using Spring Boot.</li>
          <li>Integrated backend services with frontend UI screens.</li>
          <li>Optimized SQL queries improving API response time.</li>
          <li>Resolved 50+ production issues within SLA.</li>
          <li>Performed bug fixes, enhancements, and feature implementation.</li>
          <li>Worked closely with cross-functional Agile teams.</li>
        </ul>

        <div className="tech-stack">
          <strong>Technologies:</strong> Java, Spring Boot, MySQL, JavaScript
        </div>
      </div>

      {/* Project 3 */}

      <div className="project-card">
        <h3>Visitor Management System</h3>

        <p>
          Developed a full-stack Visitor Management System using React,
          Spring Boot, and MySQL to digitize visitor registration and tracking.
        </p>

        <ul>
          <li>Designed responsive UI using React, HTML, CSS, and JavaScript.</li>
          <li>Built RESTful CRUD APIs for visitor management.</li>
          <li>Integrated MySQL for visitor information storage.</li>
          <li>Implemented validation, search, and error handling features.</li>
          <li>Secured APIs using JWT Authentication and Authorization.</li>
          <li>Integrated Twilio SMS service for OTP and notification alerts.</li>
          <li>Used GitHub for version control and collaborative development.</li>
        </ul>

        <div className="tech-stack">
          <strong>Technologies:</strong> React, Java, Spring Boot, MySQL,
          HTML, CSS, JavaScript, REST APIs, GitHub, JWT, Twilio
        </div>
      </div>

    </section>
  );
}