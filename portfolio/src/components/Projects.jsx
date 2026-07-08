import { Github, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";

const Projects = () => {
  const featured = projects.find(
    (project) => project.featured
  );

  const others = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="text-sky-400 font-semibold">
            PROJECTS
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Featured Work
          </h2>

        </div>

        {/* Featured Project */}

        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 md:p-12">

          <div className="grid lg:grid-cols-2 gap-10">

            <div>

              <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 text-sm">
                Featured Project
              </span>

              <h3 className="mt-4 text-4xl font-bold">
                {featured.title}
              </h3>

              <p className="mt-6 text-slate-400 leading-relaxed">
                {featured.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">

                {featured.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-slate-800 text-sm"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              <div className="flex gap-4 mt-8">

                <a
                  href={featured.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600"
                >
                  <Github size={18} />
                  GitHub
                </a>

                <a
                  href={featured.demo}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>

              </div>

            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl min-h-[300px] flex items-center justify-center">

              <p className="text-slate-500">
                {/* <img
            src={projectImage}
            alt="SkillsForgeAI"
            className="w-full h-full object-cover rounded-xl"
            /> */}
              </p>

            </div>

          </div>

        </div>

        {/* Other Projects */}

        <div className="grid md:grid-cols-2 gap-8 mt-12">

          {others.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition"
            >

              <h3 className="text-2xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-4 text-slate-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">

                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-slate-800 text-sm"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;