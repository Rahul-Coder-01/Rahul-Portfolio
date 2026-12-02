
function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-16 py-20 bg-slate-900 text-white"
    >
      <div className="max-w-4xl mx-auto">

        <p className="text-violet-400 text-center tracking-widest mb-3">
          GET IN TOUCH
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Contact <span className="text-violet-500">Me</span>
        </h2>

        <p className="text-slate-400 text-center mb-12">
          Have a project or opportunity? Let's connect!
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact Information */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-6">
              Let's Connect
            </h3>

            <div className="space-y-5">
              <div>
                <p className="text-violet-400 text-sm">Email</p>
                <p className="text-slate-300">Your email address</p>
              </div>

              <div>
                <p className="text-violet-400 text-sm">Location</p>
                <p className="text-slate-300">Jaipur, Rajasthan</p>
              </div>

              <div>
                <p className="text-violet-400 text-sm">Availability</p>
                <p className="text-slate-300">
                  Open to opportunities
                </p>
              </div>
              <div>
  <p className="text-violet-400 text-sm mb-2">Social Links</p>

  <div className="flex gap-4">
    <a
      href="https://github.com/Rahul-Coder-01"
      target="_blank"
      rel="noreferrer"
      className="text-slate-300 hover:text-violet-400"
    >
      GitHub →
    </a>

    <a
      href="https://www.instagram.com/o.x_rahul_01/"
      target="_blank"
      rel="noreferrer"
      className="text-slate-300 hover:text-violet-400"
    >
      Instagram →
    </a>
  </div>
</div>
            </div>
          </div>

          {/* Contact Form UI */}
          <form className="bg-slate-950 border border-slate-800 rounded-xl p-6">
            <div className="mb-5">
              <label className="block text-sm mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm mb-2">Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-violet-500"
              ></textarea>
            </div>

            <button
              type="button"
              className="w-full bg-violet-600 hover:bg-violet-700 py-3 rounded-lg transition"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
