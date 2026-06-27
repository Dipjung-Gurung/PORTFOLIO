export const About = () => {
  const frontendSkills = ["React", "TailwindCss","API Integration (Fetch / Axios)","Redux","Responsive Design"];
  const backendSkills = ["Node.js","Express.js", "MongoDB","REST API Development","Postman"];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center py-20">
      <div className="max-w-screen flex items-center justify-center py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/1 border hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6">
              Passionate Developer With Expertise In Building Scalable Web
              Applications And Creating Innovative Solutions
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all mt-5">
                <h3 className="text-xl font-bold mb-4">Front-End</h3>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 transition shadow-sm hover:shadow-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all mt-5">
                <h3 className="text-xl font-bold mb-4">Back-End</h3>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 transition shadow-sm hover:shadow-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 rounded-xl border-white/1 border hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Education</h3>
                <ul className="list-disc list-inside  text-gray-300 space-y-2">
                  <li>
                    <strong>+2</strong> H.N.A (Passed Year 2077 BS)
                  </li>
                  <li>
                    <strong>BCA</strong> Danfe Colllege (2079 BS - 2083 BS)
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl border-white/1 border hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Experience</h3>
                <div className="space-y-4 text gray-300">
                  <div>
                    <h4 className="font-semibold">{""}
                      BCA Student At Danfe College
                    </h4>
                    <p>
                      Designed Ecommerce website.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
