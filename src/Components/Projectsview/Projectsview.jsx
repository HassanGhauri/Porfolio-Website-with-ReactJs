import { useContext } from "react";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { PortfolioContext } from "../../Context/PortfolioContext";
import attendanceImage from "../../assets/ATTENDENCEAPP.png";
import quizImage from "../../assets/Crescent Quizzes_ Learn and Grow.png";
import ecommerceImage from "../../assets/Ecommerce.png";
import hrmsImage from "../../assets/HRMS1.png";
import schoolImage from "../../assets/Modern School Management Dashboard.png";
import weatherImage from "../../assets/WeatherApp.png";
import "./Projectsview.css";

const projects = [
  {
    name: "School Management System",
    description:
      "A school management platform with an Angular frontend and ASP.NET backend.",
    image: schoolImage,
    imageAlt: "School management system dashboard",
    technologies: ["Angular", "ASP.NET", "MySQL"],
    liveUrl: "https://school-managment-system-sms123.netlify.app/",
    repositories: [
      {
        label: "Front-end code",
        url: "https://github.com/HassanGhauri/School-Management-App-Angular",
      },
      {
        label: "Back-end code",
        url: "https://github.com/HassanGhauri/SchoolManagementSystem-Asp.Net",
      },
    ],
  },
  {
    name: "Quiz App",
    description:
      "An interactive quiz app for answering questions and checking your results.",
    image: quizImage,
    imageAlt: "Crescent Quizzes learning app",
    technologies: ["Vue.js", "Laravel", "MySQL"],
    liveUrl: "https://quiz-app-v1-cqs.netlify.app/",
    repositories: [
      {
        label: "Front-end code",
        url: "https://github.com/HassanGhauri/Quiz-App-Vue",
      },
      {
        label: "Back-end code",
        url: "https://github.com/HassanGhauri/Quiz-App-Laravel",
      },
    ],
  },
  {
    name: "E-commerce Website",
    description:
      "An online storefront for browsing products and managing a shopping experience.",
    image: ecommerceImage,
    imageAlt: "E-commerce website product catalog",
    technologies: ["React", "Node.js", "MongoDB"],
    repositories: [
      {
        label: "View code",
        url: "https://github.com/HassanGhauri/Ecommerce_Website",
      },
    ],
  },
  {
    name: "HR Management System",
    description:
      "An HR management system with an interface for organizing employee-related workflows.",
    image: hrmsImage,
    imageAlt: "HR management system interface",
    technologies: ["React", "Node.js", "MySQL"],
    repositories: [
      { label: "View code", url: "https://github.com/HassanGhauri/HRMS" },
    ],
  },
  {
    name: "Weather App",
    description:
      "A React weather app that presents weather conditions in a simple dashboard.",
    image: weatherImage,
    imageAlt: "Weather app showing current conditions",
    technologies: ["React"],
    repositories: [
      {
        label: "View code",
        url: "https://github.com/HassanGhauri/React-Weather-App",
      },
    ],
  },
  {
    name: "Attendance App",
    description:
      "A web app for managing attendance records and reviewing attendance data.",
    image: attendanceImage,
    imageAlt: "Attendance app sign-in screen",
    technologies: ["React", "Node.js", "MongoDB"],
    repositories: [
      {
        label: "View code",
        url: "https://github.com/HassanGhauri/Attendence-App",
      },
    ],
  },
];

const Projectsview = () => {
  const { Projectref } = useContext(PortfolioContext);

  return (
    <section ref={Projectref} className="projects" id="projects">
      <div className="project-intro">
        <p className="project-eyebrow">Selected work</p>
        <h2>Projects</h2>
        <p className="project-summary">
          A selection of applications I&apos;ve built and the technologies behind
          them.
        </p>
        <a
          className="github-profile-link"
          href="https://github.com/HassanGhauri"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub aria-hidden="true" />
          <span>Explore my GitHub</span>
          <FaArrowUpRightFromSquare aria-hidden="true" />
        </a>
      </div>

      <div className="project-content">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <img
              className="project-img"
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
            />
            <div className="project-card-content">
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-technologies" aria-label="Technologies">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <div className="project-actions">
                {project.liveUrl && (
                  <a
                    className="project-link"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} live website`}
                  >
                    <span>Live website</span>
                    <FaArrowUpRightFromSquare aria-hidden="true" />
                  </a>
                )}
                {project.repositories.length > 1 ? (
                  <details className="project-repositories">
                    <summary
                      className="project-link"
                      aria-label={`Choose a ${project.name} GitHub repository`}
                    >
                      <FaGithub aria-hidden="true" />
                      <span>View code</span>
                    </summary>
                    <div className="project-repository-menu">
                      {project.repositories.map((repository) => (
                        <a
                          key={repository.url}
                          href={repository.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {repository.label}
                          <FaArrowUpRightFromSquare aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </details>
                ) : (
                  <a
                    className="project-link"
                    href={project.repositories[0].url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} source code on GitHub`}
                  >
                    <FaGithub aria-hidden="true" />
                    <span>View code</span>
                    <FaArrowUpRightFromSquare aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projectsview;
