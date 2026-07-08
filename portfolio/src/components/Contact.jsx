import {
  Mail,
  Linkedin,
  Github,
  MapPin,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-sky-400 font-semibold">
            CONTACT
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Let's Build Something Great
          </h2>

          <p className="mt-4 text-slate-400">
            Open to Software Engineering,
            Full Stack Development,
            Internship and Freelance Opportunities.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* Contact Info */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <h3 className="text-2xl font-semibold">
              Get In Touch
            </h3>

            <div className="space-y-6 mt-8">

              <a
                href="mailto:kirtanrathod1123@gmail.com"
                className="flex items-center gap-4 text-slate-300 hover:text-sky-400"
              >
                <Mail />
                <span>
                  kirtanrathod1123@gmail.com
                </span>
              </a>

              <a
                href="https://github.com/CodeExplorer777"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-sky-400"
              >
                <Github />
                <span>
                  github.com/CodeExplorer777
                </span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-sky-400"
              >
                <Linkedin />
                <span>
                  LinkedIn Profile
                </span>
              </a>

              <div className="flex items-center gap-4 text-slate-300">
                <MapPin />
                <span>
                  Ahmedabad, Gujarat, India
                </span>
              </div>

            </div>

          </div>

          {/* Contact Form */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-sky-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-sky-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-sky-500"
              />

              <button
                className="w-full bg-sky-500 hover:bg-sky-600 py-3 rounded-xl font-semibold"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;