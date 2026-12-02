
function Skills() {
  const skills = [
    { name: "HTML5", level: "Structure" },
    { name: "CSS3", level: "Styling" },
    { name: "JavaScript", level: "Programming" },
    { name: "React", level: "Frontend Library" },
    { name: "Tailwind CSS", level: "CSS Framework" },
    { name: "Git & GitHub", level: "Version Control" },
  ];

  return (
    <section id="skills" className="px-6 md:px-16 py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto">

        <p className="text-violet-400 text-center tracking-widest mb-3">
          WHAT I KNOW
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          My <span className="text-violet-500">Skills</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-950 border border-slate-800 p-6 rounded-xl hover:border-violet-500 hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">
                {skill.name}
              </h3>

              <p className="text-slate-400 text-sm">
                {skill.level}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;