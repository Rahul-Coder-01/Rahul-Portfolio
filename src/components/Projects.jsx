
function Projects() {
  const projects = [
    {
      title: "Brew Cafe Website",
      description:
        "A modern and responsive cafe website with menu, hero section and contact details.",
      tech: ["HTML", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/Rahul-Coder-01/cafe-website",
      demo: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "My personal developer portfolio built using React and Tailwind CSS.",
      tech: ["React", "Tailwind CSS"],
      github: "#",
      demo: "#",
    },
    {
      title: "Coming Soon",
      description:
        "More exciting projects are currently in development.",
      tech: ["React", "JavaScript"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="px-6 md:px-16 py-20 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto">

        <p className="text-violet-400 text-center tracking-widest mb-3">
          MY WORK
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-violet-500">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-violet-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="h-36 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-900 flex items-center justify-center mb-6">
                <span className="text-4xl">{"</>"}</span>
              </div>

              <h3 className="text-xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-slate-400 text-sm leading-6 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="text-xs bg-slate-800 text-violet-300 px-3 py-1 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-violet-400 hover:text-violet-300 text-sm"
                >
                  GitHub →
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-violet-400 hover:text-violet-300 text-sm"
                >
                  Live Demo →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
