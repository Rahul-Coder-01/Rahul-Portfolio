function Hero() {
    return (
        <section
  id="home"
  className="min-h-[85vh] grid md:grid-cols-2 items-center gap-12 px-6 md:px-16 py-16 text-white"
>
  {/* Left Side - Introduction */}
  <div>
    <p className="text-violet-400 tracking-widest mb-4">
      WELCOME TO MY PORTFOLIO
    </p>

    <h1 className="text-4xl md:text-6xl font-bold mb-4">
      Hi, I'm <span className="text-violet-500">Rahul Prajapat</span>
    </h1>

    <h2 className="text-2xl md:text-3xl text-slate-300 mb-5">
      Frontend Developer
    </h2>

    <p className="text-slate-400 max-w-xl leading-7">
      I build modern, responsive and user-friendly websites
      using HTML, CSS, JavaScript, React and Tailwind CSS.
    </p>

    <div className="flex flex-wrap gap-4 mt-8">
      <a
        href="#projects"
        className="bg-violet-600 hover:bg-violet-700 px-7 py-3 rounded-lg transition"
      >
        View My Work
      </a>

      <a
        href="#contact"
        className="border border-violet-500 hover:bg-violet-500 px-7 py-3 rounded-lg transition"
      >
        Contact Me
      </a>
      <a
  href="/Rahul-Resume.pdf"
  download
  className="inline-block mt-4 bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg transition"
>
  Download Resume ↓
</a>
    </div>
  </div>

  {/* Right Side - Developer Illustration */}
  <div className="flex justify-center">
    <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">

      <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-700">
        <span className="w-3 h-3 rounded-full bg-red-500"></span>
        <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
        <span className="w-3 h-3 rounded-full bg-green-500"></span>
        <p className="text-slate-400 text-sm ml-3">developer.jsx</p>
      </div>

      <div className="p-6 font-mono text-sm leading-8">
        <p className="text-violet-400">const developer = {"{"}</p>
        <p className="pl-5 text-slate-300">
          name: <span className="text-green-400">"Rahul"</span>,
        </p>
        <p className="pl-5 text-slate-300">
          role: <span className="text-green-400">"Frontend Developer"</span>,
        </p>
        <p className="pl-5 text-slate-300">skills: [</p>
        <p className="pl-10 text-yellow-300">"HTML", "CSS",</p>
        <p className="pl-10 text-yellow-300">"JavaScript", "React",</p>
        <p className="pl-10 text-yellow-300">"Tailwind CSS"</p>
        <p className="pl-5 text-slate-300">],</p>
        <p className="pl-5 text-slate-300">
          passion: <span className="text-green-400">"Building Websites"</span>
        </p>
        <p className="text-violet-400">{"};"}</p>

        <div className="mt-6 border-t border-slate-700 pt-4">
          <p className="text-green-400">● Available for opportunities</p>
          <p className="text-slate-500">// Turning ideas into reality</p>
        </div>
      </div>
    </div>
  </div>
</section>
    )
}

export default Hero;

