import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "Hashing & Rainbow Table Password Security Lab",
      desc: "Web-based security application that demonstrates password hashing, salt protection, password strength analysis and rainbow table attacks.",
      tech: "Python • Flask • SQLite • Security",
      github: "https://github.com/hassan123355/project-hassan-hash",
      showGithub: true,
    },

    {
      title: "PurpleEye - Intelligent Purple Team Platform",
      desc: "A cybersecurity platform that combines offensive security (Pentest) and defensive security (SOC) in one system.",
      tech: "Cyber Security • AI • Web",
      showGithub: false,
    },

    {
      title: "Student AI Chatbot",
      desc: "An intelligent chatbot that helps students answer questions, summarize content and assist with learning.",
      tech: "Python • Machine Learning • NLP",
      github: "https://github.com/hassan123355/Student-AI-Chatbot",
      showGithub: true,
    },

    {
      title: "Interactive Portfolio",
      desc: "Modern responsive portfolio website with animations and smooth user experience.",
      tech: "React • CSS • JavaScript",
      showGithub: false,
    },
  ];


  return (
    <section 
      className="projects"
      id="projects"
      data-aos="fade-up"
    >

      <h2>
        My <span>Projects</span>
      </h2>


      <div className="projects-container">

        {projects.map((project, index) => (

          <div
            className="project-card"
            key={index}
            data-aos="zoom-in-up"
          >

            <h3>
              {project.title}
            </h3>


            <p>
              {project.desc}
            </p>


            <span>
              {project.tech}
            </span>


            <div className="project-buttons">

              {project.showGithub && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  GitHub
                </a>
              )}

            </div>


          </div>

        ))}

      </div>


    </section>
  );
}


export default Projects;