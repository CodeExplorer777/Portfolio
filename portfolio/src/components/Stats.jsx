const stats = [
  {
    value: "4+",
    label: "Internships",
  },
  {
    value: "8.1",
    label: "CGPA",
  },
  {
    value: "10+",
    label: "Technologies",
  },
  {
    value: "2026",
    label: "Graduate",
  },
];

const Stats = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 text-center backdrop-blur"
            >
              <h3 className="text-4xl font-bold text-sky-400">
                {item.value}
              </h3>

              <p className="mt-2 text-slate-400">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;