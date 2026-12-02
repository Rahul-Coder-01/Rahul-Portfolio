
function Projects() {
  const projects = [
    {
      title: "Brew Cafe Website",
      description:
        "A modern cafe website featuring an attractive homepage, menu section and contact details.",
      tech: ["HTML", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/Rahul-Coder-01/cafe-website",
      status: "Completed",
      icon: "☕",
    },
    {
      title: "Personal Portfolio",
      description:
        "My personal developer portfolio built with React and Tailwind CSS to showcase my skills and projects.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/Rahul-Coder-01/rahul-portfolio",
      status: "Completed",
      icon: "</>",
    },
    {
      title: "Upcoming Project",
      description:
        "I am currently learning and building new projects. More exciting work will be added soon.",
      tech: ["React", "JavaScript"],
      status: "In Progress",
      icon: "🚀",
    },
  ];

  return (
    <section
      id="projects"
      className="px-6 md:px-16 py-20 bg-slate-950 text-white"
    >
      <div className="max-w-6xl mx-auto">

        <p className="text-violet-400 text-center tracking-widest mb-3">
          MY WORK
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-violet-500">Projects</span>
        </h2>

        <p className="text-slate-400 text-center mb-12">
          Some projects I have built during my learning journey.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-violet-500 hover:-translate-y-2 transition duration-300"
            >

              <div className="h-40 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-700 to-slate-900 flex items-center justify-center mb-6">
                <span className="text-5xl font-bold text-white">
                  {project.icon}
                </span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>

                <span className="text-xs text-violet-300 bg-violet-500/10 px-3 py-1 rounded-full">
                  {project.status}
                </span>
              </div>

              <p className="text-slate-400 text-sm leading-6 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="text-xs bg-slate-800 text-violet-300 px-3 py-1.5 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-violet-400 hover:text-violet-300 text-sm font-medium"
                >
                  View on GitHub →
                </a>
              )}

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
