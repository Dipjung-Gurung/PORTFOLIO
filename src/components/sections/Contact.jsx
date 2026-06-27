import { useState } from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import emailjs from "emailjs-com";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const SERVICE_ID = "service_klngpek";
  const TEMPLATE_ID = "template_s0lrllt";
  const PUBLIC_KEY = "nn89z0ca_DQ5ESLAf";

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then(() => {
        alert("Message Sent!");

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      })
      .catch((error) => {
        console.log("EmailJS Error:", error);
        alert("Oops! Something went wrong");
      });
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="px-4 w-full max-w-lg mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center md:text-left">
            Get In Touch
          </h2>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* NAME */}
            <input
              type="text"
              name="name"
              value={formData.name}
              required
              placeholder="Enter Your Name"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 rounded px-5 py-4 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              value={formData.email}
              required
              placeholder="Enter Your Email"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 rounded px-5 py-4 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
            />

            {/* MESSAGE */}
            <textarea
              name="message"
              value={formData.message}
              required
              placeholder="Enter Your Message"
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className="w-full bg-white/5 border border-white/10 rounded px-5 py-4 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5"
            />

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-4 px-6 rounded font-medium transition hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
            >
              Send Message
            </button>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
};