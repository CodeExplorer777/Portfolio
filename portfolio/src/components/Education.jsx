import { GraduationCap, Award, Trophy } from "lucide-react";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="text-sky-400 font-semibold">
            EDUCATION
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Education & Achievements
          </h2>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Education */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

            <GraduationCap
              size={32}
              className="text-sky-400"
            />

            <h3 className="mt-6 text-2xl font-semibold">
              B.E Computer Engineering
            </h3>

            <p className="mt-3 text-slate-400">
              Government Engineering College, Modasa
            </p>

            <p className="mt-2 text-slate-500">
              2022 - 2026
            </p>

            <p className="mt-6 text-xl font-semibold text-sky-400">
              CGPA: 8.1
            </p>

          </div>

          {/* Achievement */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

            <Award
              size={32}
              className="text-purple-400"
            />

            <h3 className="mt-6 text-2xl font-semibold">
              Academic Excellence
            </h3>

            <p className="mt-3 text-slate-400">
              Received Academic Excellence Award
              for maintaining 8+ CPI.
            </p>

          </div>

          {/* LeetCode */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

            <Trophy
              size={32}
              className="text-yellow-400"
            />

            <h3 className="mt-6 text-2xl font-semibold">
              Problem Solving
            </h3>

            <p className="mt-3 text-slate-400">
              Actively solving Data Structures
              and Algorithms problems on LeetCode.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Education;