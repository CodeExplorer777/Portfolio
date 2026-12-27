import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../data/profile";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">

      {/* Background Blur */}
      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-purple-500/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sky-400 font-semibold"
            >
              👋 Welcome to my portfolio
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-5xl md:text-7xl font-bold leading-tight"
            >
              {profile.name}
            </motion.h1>

            <h2 className="mt-3 text-2xl text-slate-300">
              {profile.title}
            </h2>

            <p className="mt-6 text-slate-400 text-lg max-w-xl">
              {profile.subtitle}
            </p>

            <div className="flex items-center gap-2 mt-6 text-slate-400">
              <MapPin size={18} />
              <span>{profile.location}</span>
            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
             <a
            href="#projects"
            className="inline-flex items-center px-6 py-3 bg-sky-500 rounded-xl hover:bg-sky-600 transition-all duration-300 font-medium shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40"
          >
            View Projects
          </a>
            {/* 
              <button className="px-6 py-3 border border-slate-700 rounded-xl hover:border-sky-500 transition">
                Download Resume
              </button> */}
              <a
              href="/Kirtan_Resume_Full_Stack.pdf"
              download
              className="px-6 py-3 rounded-xl border border-slate-700"
            >
              Download Resume
            </a>
            </div>

            {/* Socials */}
            <div className="flex gap-4 mt-8">

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500"
              >
                <Github />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500"
              >
                <Linkedin />
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500"
              >
                <Mail />
              </a>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="h-80 w-80 rounded-3xl bg-gradient-to-br from-sky-500 to-purple-600 p-[2px]">

                <div className="h-full w-full rounded-3xl bg-slate-950 flex items-center justify-center">

                  <div className="text-center">
                    <h3 className="text-8xl font-bold text-sky-400">
                      KR
                    </h3>

                    <p className="text-slate-400 mt-3">
                      Full Stack Developer
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Tech Stack Pills */}
        <div className="mt-16 flex flex-wrap gap-4 justify-center">

          {profile.techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Hero;