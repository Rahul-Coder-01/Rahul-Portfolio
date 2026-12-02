
function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 px-6 md:px-16 py-8 text-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold">
          Rahul<span className="text-violet-500">.dev</span>
        </a>

        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-5 text-sm text-slate-400">
          <a href="#home" className="hover:text-violet-400">Home</a>
          <a href="#about" className="hover:text-violet-400">About</a>
          <a href="#skills" className="hover:text-violet-400">Skills</a>
          <a href="#projects" className="hover:text-violet-400">Projects</a>
          <a href="#contact" className="hover:text-violet-400">Contact</a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Rahul.dev
        </p>

      </div>

      <div className="flex justify-center mt-6">
  <a
    href="#home"
    className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-lg transition"
  >
    ↑ Back to Top
  </a>
</div>
    </footer>
  );
}

export default Footer;
