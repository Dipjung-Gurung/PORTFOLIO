import { RevealOnScroll } from "../RevealOnScroll";
import heroImage from "../../assets/dip.jpg";
import resumePDF from "../../assets/Frontend.pdf";

export const Home = () => {
  return (
    <>
      <section
        id="home"
        className="min-h-screen w-full flex items-center justify-center relative pt-28 md:pt-16 lg:pt-20"
      >
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row items-center justify-center w-full px-4 gap-y-8 md:gap-x-12">
            <div className="text-center md:text-left md:w-1/2 z-10 px-4">
              <h1 className="text-3xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Hi, It's Me Dipjung
              </h1>
              <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto md:mx-0">
                I am a front end developer with the proficiency in html, css, js
                and react with an ambition to build my career in web development
                and looking forward to it.
              </p>
              <div className="flex justify-center md:justify-start space-x-4 mb-4">
                <a
                  href="#projects"
                  className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                >
                  View Project
                </a>

                <a
                  href="#contact"
                  className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                >
                  Contact Me
                </a>

                <a
                  href={resumePDF}
                  download="DIPJUNG.pdf"
                  className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                >
                  Download CV
                </a>
              </div>
            </div>

            <img
              src={heroImage}
              alt="Dipjung"
              className="w-72 h-72 sm:w-80 sm:h-80 md:w-100 md:h-100 rounded-full object-cover shadow-2xl border border-white/10"
            />
          </div>
        </RevealOnScroll>
      </section>
    </>
  );
};
