export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">

        <h2>ABOUT ME</h2>

        <p className="about-intro">
          Software Engineer with 2+ years of experience in Java Full Stack
          Development, specializing in Banking and Financial Applications.
        </p>

        <div className="about-grid">

          {/* LEFT SIDE */}

          <div className="about-left">
            <h3>PROFILE</h3>

            <p>
              Software Engineer with experience in developing and maintaining
              enterprise-scale banking applications using Java, Spring Boot,
              ReactJS, and MySQL.
            </p>

            <br />

            <p>
              Experienced in REST APIs, Microservices, Product Maintenance,
              Error Maintenance, Maker-Checker workflows, and Personal Finance
              Management modules.
            </p>

            <br />

            <p>
              Passionate about building scalable applications, solving complex
              problems, and continuously learning modern technologies.
            </p>

            <br />

            <div className="personal-info">
              <p><strong>Name:</strong> Vishalini AJ</p>
              <p><strong>Experience:</strong> 2+ Years</p>
              <p><strong>Location:</strong> Bangalore, Karnataka</p>
              <p><strong>Email:</strong> vishaliniaj@gmail.com</p>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="about-right">

            <h3>CORE SKILLS</h3>

            <div className="skill">
              <span>Java</span>
              <div className="bar">
                <div className="fill w95"></div>
              </div>
            </div>

            <div className="skill">
              <span>Spring Boot</span>
              <div className="bar">
                <div className="fill w95"></div>
              </div>
            </div>

            <div className="skill">
              <span>Microservices</span>
              <div className="bar">
                <div className="fill w90"></div>
              </div>
            </div>

            <div className="skill">
              <span>REST APIs</span>
              <div className="bar">
                <div className="fill w90"></div>
              </div>
            </div>

            <div className="skill">
              <span>ReactJS</span>
              <div className="bar">
                <div className="fill w85"></div>
              </div>
            </div>

            <div className="skill">
              <span>MySQL</span>
              <div className="bar">
                <div className="fill w90"></div>
              </div>
            </div>

            <div className="skill">
              <span>JavaScript</span>
              <div className="bar">
                <div className="fill w85"></div>
              </div>
            </div>

            <div className="skill">
              <span>Docker</span>
              <div className="bar">
                <div className="fill w75"></div>
              </div>
            </div>

            <div className="skill">
              <span>Kafka</span>
              <div className="bar">
                <div className="fill w70"></div>
              </div>
            </div>

            <div className="skill">
              <span>Redis</span>
              <div className="bar">
                <div className="fill w70"></div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}