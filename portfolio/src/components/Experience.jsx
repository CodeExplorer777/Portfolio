import { Briefcase } from "lucide-react";

const experiences = [
  {
    year: "2026",
    role: "Backend Developer Intern",
    company: "Alpha E Barcode Solutions",
    description:
      "Developed backend APIs and ERP modules using .NET and PostgreSQL. Worked on authentication, database integration and enterprise software development.",
    tech: [".NET", "PostgreSQL", "REST APIs"],
  },

  {
    year: "2025",
    role: "Software Developer Intern",
    company: "Infosys Springboard",
    description:
      "Contributed to the Maritime Vessel Tracking System project. Worked on backend development and API integration.",
    tech: ["React", "Django", "APIs"],
  },

  {
    year: "2025",
    role: "AI Intern",
    company: "IBM CSRBOX",
    description:
      "Worked on an AI-powered climate action project aligned with UN SDG 13 using machine learning and data visualization.",
    tech: ["AI", "Machine Learning", "Data Visualization"],
  },

  {
    year: "2025",
    role: "Flutter Intern",
    company: "INFOLABZ",
    description:
      "Built cross-platform mobile applications and gained experience in UI development, debugging and application logic.",
    tech: ["Flutter", "Dart", "Mobile Development"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">

          <p className="text-sky-400 font-semibold">
            EXPERIENCE
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Professional Journey
          </h2>

        </div>

        <div className="relative">

          <div className="absolute left-4 top-0 bottom-0 w-px bg-slate-700" />

          <div className="space-y-12">

            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-14"
              >

                <div className="absolute left-0 top-2 h-8 w-8 rounded-full bg-sky-500 flex items-center justify-center">
                  <Briefcase size={16} />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition">

                  <span className="text-sky-400 text-sm">
                    {exp.year}
                  </span>

                  <h3 className="mt-2 text-2xl font-semibold">
                    {exp.role}
                  </h3>

                  <p className="text-slate-400 mt-1">
                    {exp.company}
                  </p>

                  <p className="mt-4 text-slate-400 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-6">

                    {exp.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm rounded-full bg-slate-800 border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;