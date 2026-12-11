
function Skills() {
    const categories = [
        {
            title: "Programming Languages",
            icon: "💻",
            skills: ["C", "Python", "Java"]
        },
        {
            title: "Frontend Development",
            icon: "🌐",
            skills: ["HTML", "CSS", "JavaScript", "React"]
        },
        {
            title: "Database",
            icon: "🗄️",
            skills: ["SQL", "Oracle"]
        },
        {
            title: "Tools & Analytics",
            icon: "📊",
            skills: ["Excel", "Power BI", "Statistics"]
        }
    ];

    return (
        <section className="skills" id="skills">
            <h1>My Technical Skills</h1>

            <p className="skills-intro">
                Technologies and tools I use in my learning and projects.
            </p>

            <div className="skills-container">
                {categories.map((category) => (
                    <div className="skill-card" key={category.title}>
                        <h2>{category.icon} {category.title}</h2>

                        <div className="skill-list">
                            {category.skills.map((skill) => (
                                <span className="skill-item" key={skill}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;
