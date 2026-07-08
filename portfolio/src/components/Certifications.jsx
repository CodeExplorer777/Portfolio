const certifications = [
  {
    title: "Python Training",
    issuer: "IIT Bombay",
    year: "2024",
  },

  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: "2025",
  },

  {
    title: "REST API Development with PHP",
    issuer: "Udemy",
    year: "2024",
  },

  {
    title: "Flutter Internship Certificate",
    issuer: "INFOLABZ",
    year: "2025",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="text-sky-400 font-semibold">
            CERTIFICATIONS
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Continuous Learning
          </h2>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-sky-500 transition"
            >
              <h3 className="text-lg font-semibold">
                {cert.title}
              </h3>

              <p className="mt-2 text-slate-400">
                {cert.issuer}
              </p>

              <p className="mt-4 text-sky-400 text-sm">
                {cert.year}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;