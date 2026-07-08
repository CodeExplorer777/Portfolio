import { skillCategories } from "../data/skills";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="text-sky-400 font-semibold">
            SKILLS
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Technical Expertise
          </h2>

          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Technologies and tools I use to build
            scalable, reliable and modern software.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition"
            >

              <h3 className="text-xl font-semibold mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm"
                  >
                    {skill}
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

export default Skills;