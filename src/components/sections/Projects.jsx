import { RevealOnScroll } from "../RevealOnScroll";
import ecommerceImg from "../../assets/image.png";
import portfolioImg from "../../assets/img1.png";

export const Projects = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="mb-9 text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3">
            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
              
              <img
                src={ecommerceImg}
                alt="Ecommerce Project"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />

              <h3 className="mb-2 font-bold">Ecommerce Website</h3>
              <p>Scalable Ecommerce Website with Only FrontEnd Not BackEnd Is Included</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {["React.Js","Tailwind Css"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center mt-4">

                <a
                  href="https://proj-six-zeta.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project
                </a>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
              
              <img
                src={portfolioImg}
                alt="Portfolio Website"
                className="rounded-lg mb-4 w-full h-48 object-cover"
              />

              <h3 className="mb-2 font-bold">Portfolio Website</h3>
              <p>Personal Portfolio Website showcasing Projects and Skills</p>

              <div className="mt-3 flex flex-wrap gap-2">
                {["React.Js", "Tailwind CSS"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

      </RevealOnScroll>
    </section>
  );
};
