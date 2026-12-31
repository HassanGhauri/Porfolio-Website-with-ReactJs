/* eslint-disable no-unused-vars */
import React, { useContext, useState } from "react";
import img1 from "../../assets/DIGISKILLS_Certificate_WordPress-1.png";
import img2 from "../../assets/MERN CERTIFICATE-1.png";
import img3 from "../../assets/Mobile-Development-Certificate.png";
import img4 from "../../assets/DSTP_Certificate_ Mobile_App_Development-1.png";
import "./About.css";
import { PortfolioContext } from "../../Context/PortfolioContext";

const About = () => {
  const { Aboutref } = useContext(PortfolioContext);

  const [modal, setModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [certificateTitle, setCertificateTitle] = useState("");

  const openModal = (img, title) => {
    setSelectedImage(img);
    setCertificateTitle(title);
    setModal(true);
  };

  const closeModal = () => {
    setModal(false);
  };

  return (
    <div ref={Aboutref} className="about">
      <div className="about-content">
        <h1>About Me</h1>
        <p className="about-intro">
          Hi, I am <span>Muhammad Hassan Ghauri</span>, a Full-Stack Software
          Engineer experienced in developing, enhancing, and maintaining web and
          mobile applications and SaaS platforms. I work across Angular, Vue.js,
          React, NestJS, ASP.NET, Spring Boot, Laravel, Flutter, and React
          Native, with a focus on REST API integration, database management,
          application optimization, scalable systems, and clean software
          architecture. I also bring experience with AI-powered solutions,
          including LLM integration, prompt engineering, LangChain, and
          RAG-based applications.
        </p>

        <div className="about-highlights">
          <section className="about-group">
            <h2>Education</h2>
            <div className="about-card education-card">
              <div className="education-list">
                <article className="education-entry">
                  <div className="education-heading">
                    <h3>Bachelor of Computer Science</h3>
                    <time dateTime="2021-01">Jan 2021 – Jan 2025</time>
                  </div>
                  <p>University of Karachi (UBIT)</p>
                  <p className="education-location">Karachi, Pakistan</p>
                </article>
                <article className="education-entry">
                  <div className="education-heading">
                    <h3>F.Sc. Pre-Engineering</h3>
                    <time dateTime="2018-01">Jan 2018 – Jan 2020</time>
                  </div>
                  <p>Aisha Bawany Government Boys College, Karachi</p>
                  <p className="education-location">Karachi, Pakistan</p>
                </article>
              </div>
            </div>
          </section>

          <section className="about-group">
            <h2>Work Experience</h2>
            <div className="experience-list">
              <article className="experience-entry">
                <div className="experience-heading">
                  <h3>Software Engineer</h3>
                  <time dateTime="2025-02">Feb 2025 – Present</time>
                </div>
                <p>Regex Global Limited</p>
                <ul className="experience-points">
                  <li>
                    Maintained and enhanced SaaS and other web applications across
                    EdTech, eCommerce, and project management using Angular,
                    NestJS, PHP, Yii2, ASP.NET, Flutter, jQuery, and WordPress.
                  </li>
                  <li>
                    Customized WordPress themes and plugins for an eCommerce
                    store, improving its styling, layout, responsiveness, and
                    features.
                  </li>
                  <li>
                    Handled SQL migrations, SMTP email content and template
                    updates, REST API integrations, responsive improvements,
                    and performance optimizations to reduce load in EdTech
                    applications.
                  </li>
                  <li>
                    Worked on existing single-agent and multi-agent AI systems,
                    refining system prompts, data flow, and AI responses, with
                    exposure to LLM integration, LangChain, and RAG workflows.
                  </li>
                </ul>
              </article>

              <article className="experience-entry">
                <div className="experience-heading">
                  <h3>Full Stack Intern</h3>
                  <time dateTime="2024-06">Jun 2024 – Aug 2024</time>
                </div>
                <p>Technet Cloud</p>
                <ul className="experience-points">
                  <li>
                    Built a responsive MERN eCommerce application with an admin
                    product-management panel, Multer image uploads, and a
                    customer storefront with authentication, cart, and
                    purchasing.
                  </li>
                  <li>
                    Built a MERN student attendance system with an admin panel
                    for student record management and a student portal for
                    logging in and marking attendance.
                  </li>
                  <li>
                    Built an employee management system with MySQL, Node.js,
                    React, and Express, including employee administration,
                    configurable fields, and a portal for viewing personal
                    records.
                  </li>
                </ul>
              </article>
            </div>
          </section>
        </div>

        <h2>Expertise</h2>

        <div className="expertise-container">
          <article className="expertise-card">
            <h3>Full-stack development</h3>
            <p>Building complete web applications across frontend and backend.</p>
          </article>

          <article className="expertise-card">
            <h3>Responsive interfaces</h3>
            <p>Creating clear, adaptable experiences for different screen sizes.</p>
          </article>

          <article className="expertise-card">
            <h3>Backend and API integration</h3>
            <p>Developing server-side features and connecting REST APIs.</p>
          </article>

          <article className="expertise-card">
            <h3>Database and performance work</h3>
            <p>Handling SQL changes and improving application load performance.</p>
          </article>

          <article className="expertise-card">
            <h3>Mobile development</h3>
            <p>Building mobile applications with Flutter and React Native.</p>
          </article>
        </div>

        <h2>Certifications</h2>

        <div className="certificate-container">
          <div
            className="certificate-card"
            onClick={() => openModal(img2, "MERN Stack (University of Karachi)")}
          >
            <img src={img2} alt="" />
            <p>MERN Stack (University of Karachi)</p>
          </div>

          <div
            className="certificate-card"
            onClick={() => openModal(img3, "Mobile Development (Coursera)")}
          >
            <img src={img3} alt="" />
            <p>Mobile Development (Coursera)</p>
          </div>

          <div
            className="certificate-card"
            onClick={() => openModal(img1, "WordPress (Digiskills)")}
          >
            <img src={img1} alt="" />
            <p>WordPress (Digiskills)</p>
          </div>

          <div
            className="certificate-card"
            onClick={() =>
              openModal(img4, "Mobile Game and App Development (DigiSkills)")
            }
          >
            <img src={img4} alt="" />
            <p>Mobile Game and App Development (DigiSkills)</p>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}

      {modal && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeModal}>
              ×
            </span>

            <h3 className="modal-title">{certificateTitle}</h3>

            <img src={selectedImage} alt="" />
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
