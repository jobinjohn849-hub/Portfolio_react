
function Projects() {
  const projects = [
    {
      title: 'Golden Heyday Caterers',
      description:
        'A responsive multi-page catering website with services, menu, gallery and enquiry sections.',
      technologies: 'HTML, CSS, JavaScript',
      link: 'https://github.com/jobinjohn849-hub/Golden-HeyDay-Caterers'
    },
    {
      title: 'Library Management System',
      description:
        'A web application designed to manage books and library records with CRUD operations.',
      technologies: 'Python, Django, SQLite',
      link: '#'
    },
    {
      title: 'Restaurant Management System',
      description:
        'A restaurant application for managing food items, categories, prices and availability.',
      technologies: 'Python, Django, SQLite',
      link: '#'
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2 className="section-title">
        My <span>Projects</span>
      </h2>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <p>
                <strong>Technologies:</strong> {project.technologies}
              </p>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
              >
                View Project →
              </a>

            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;
