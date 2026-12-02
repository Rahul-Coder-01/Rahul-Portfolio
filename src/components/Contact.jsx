
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://formspree.io/f/mdegqpqa",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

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

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
            <h3 className="text-xl font-bold mb-6">
              Let's Connect
            </h3>

            <div className="space-y-5">
              <div>
                <p className="text-violet-400 text-sm">Email</p>
                <a
                  href="mailto:YOUR_EMAIL@gmail.com"
                  className="text-slate-300 hover:text-violet-400"
                >
rp7665086@gmail.com
                </a>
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
                <p className="text-violet-400 text-sm mb-2">
                  Social Links
                </p>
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
                    href="YOUR_INSTAGRAM_LINK"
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

          <form
            onSubmit={handleSubmit}
            className="bg-slate-950 border border-slate-800 rounded-xl p-6"
          >
            <div className="mb-5">
              <label className="block text-sm mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm mb-2">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm mb-2">
                Message
              </label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-50 py-3 rounded-lg transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="text-green-400 text-sm mt-4">
                Message sent successfully! Thank you.
              </p>
            )}

            {status === "error" && (
              <p className="text-red-400 text-sm mt-4">
                Message could not be sent. Please try again.
              </p>
            )}
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
