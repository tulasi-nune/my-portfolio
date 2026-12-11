
function Projects() {
    const projectList = [
        {
            title: "Smart Vehicle Parking Management System",
            description:
                "A software-based parking management system to manage parking slots, vehicle details and parking records.",
            technologies: ["Python", "Database", "Web Development"]
        },
        {
            title: "To-Do Task Manager",
            description:
                "A task management application to create, update, delete and track pending and completed tasks.",
            technologies: ["React", "Flask", "SQLite"]
        },
        {
            title: "Food Swift",
            description:
                "A food ordering application with restaurant menus, shopping cart and checkout functionality.",
            technologies: ["React", "Django"]
        }
    ];

    return (
        <section className="projects" id="projects">
            <h1>My Projects</h1>

            <p className="projects-intro">
                Here are some projects I have worked on.
            </p>

            <div className="projects-container">
                {projectList.map((project) => (
                    <div className="project-card" key={project.title}>
                        <div className="project-icon">💻</div>

                        <h2>{project.title}</h2>

                        <p>{project.description}</p>

                        <div className="project-tech">
                            {project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;
