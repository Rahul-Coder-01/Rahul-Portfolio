
function About() {
  return (
    <section id="about" className="px-6 md:px-16 py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>
          <p className="text-violet-400 tracking-widest mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            About <span className="text-violet-500">Me</span>
          </h2>

          <p className="text-slate-400 leading-7 mb-4">
            Hello! I'm Rahul Prajapat, an aspiring Frontend Developer
            passionate about creating modern and user-friendly websites.
          </p>

          <p className="text-slate-400 leading-7 mb-6">
            I'm learning HTML, CSS, JavaScript, React and Tailwind CSS.
            My goal is to improve my skills and build real-world projects.
          </p>

          <a
            href="#contact"
            className="inline-block bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-lg transition"
          >
            Let's Talk
          </a>
        </div>

        {/* Right Side */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6">
            My Journey
          </h3>

          <div className="space-y-6">
            <div>
              <h4 className="text-violet-400 font-semibold">
                Learning Frontend Development
              </h4>
              <p className="text-slate-400 text-sm mt-2">
                Building my foundation in web development.
              </p>
            </div>

            <div>
              <h4 className="text-violet-400 font-semibold">
                Building Projects
              </h4>
              <p className="text-slate-400 text-sm mt-2">
                Practicing by creating real-world websites.
              </p>
            </div>

            <div>
              <h4 className="text-violet-400 font-semibold">
                Future Goal
              </h4>
              <p className="text-slate-400 text-sm mt-2">
                Become a professional Full Stack Developer.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
