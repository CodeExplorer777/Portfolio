import { GraduationCap, Briefcase, Code2 } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-sky-400 font-semibold">
            ABOUT ME
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Building Software That Solves Real Problems
          </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div>

            <p className="text-lg text-slate-300 leading-relaxed">
              I'm a final-year Computer Engineering student at
              Government Engineering College, Modasa with hands-on
              experience in Full Stack and Backend Development.
            </p>

            <p className="mt-6 text-slate-400 leading-relaxed">
              Through internships at Alpha E Barcode Solutions,
              Infosys Springboard, IBM CSRBOX and INFOLABZ,
              I have worked on enterprise software systems,
              REST APIs, AI-based solutions, Flutter applications,
              and PostgreSQL databases.
            </p>

            <p className="mt-6 text-slate-400 leading-relaxed">
              My primary interests are Software Engineering,
              Backend Development, Cloud Technologies,
              and building scalable applications that create
              real-world impact.
            </p>

          </div>

          {/* Right */}
          <div className="grid gap-6">

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

              <GraduationCap
                size={32}
                className="text-sky-400"
              />

              <h3 className="mt-4 text-xl font-semibold">
                Education
              </h3>

              <p className="mt-2 text-slate-400">
                B.E. Computer Engineering
              </p>

              <p className="text-slate-500">
                GEC Modasa • CGPA 8.1
              </p>

            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

              <Briefcase
                size={32}
                className="text-purple-400"
              />

              <h3 className="mt-4 text-xl font-semibold">
                Experience
              </h3>

              <p className="mt-2 text-slate-400">
                4 Internships Completed
              </p>

              <p className="text-slate-500">
                Backend, AI, Flutter & Software Development
              </p>

            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

              <Code2
                size={32}
                className="text-green-400"
              />

              <h3 className="mt-4 text-xl font-semibold">
                Tech Focus
              </h3>

              <p className="mt-2 text-slate-400">
                React, .NET, Django, PostgreSQL
              </p>

              <p className="text-slate-500">
                Full Stack & Backend Development
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;