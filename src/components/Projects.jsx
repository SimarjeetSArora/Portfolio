// components/Projects.jsx
import { motion } from "framer-motion";

/* logos */
import GiftibleLogo from "../assets/projects/giftible.png";
import SableLogo    from "../assets/projects/sable.png";
import DoctooLogo   from "../assets/projects/doctoo.png";
import PortfolioLogo   from "../assets/projects/portfolio.png";

export default function Projects() {
  /* data */
  const projects = [
    {
      title: "Giftible",
      desc: "Donation‑based eCommerce platform connecting NGOs with buyers.",
      link: "https://github.com/SimarjeetSArora/giftible.in",
      tech: ["React.js", "FastAPI", "Razorpay", "MySQL", "Material UI", "Twilio", "AWS EC2", "Vercel", "Git", "SMTP"],
      logo: GiftibleLogo,
    },
    {
      title: "SABLE",
      desc: "E‑commerce portal for products crafted by specially‑abled artisans.",
      link: "https://github.com/SimarjeetSArora/SABLE",
      tech: ["Bootstrap", "MySQL", "PHP", "HTML", "CSS", "JavaScript", "Git", "Apache", "XAMPP", "Razorpay", "W3.css"],
      logo: SableLogo,
    },
    {
      title: "Doctoo",
      desc: "Clinic‑management web app replacing paper prescriptions.",
      link: "https://github.com/SimarjeetSArora/Doctoo",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL", "Git", "Apache", "XAMPP", "W3.css", "Razorpay"],
      logo: DoctooLogo,
    },
    {
      title: "Portfolio",
      desc: "React based portfolio showcasing my work and skills.",
      link: "https://github.com/SimarjeetSArora/Portfolio",
      tech: ["React.js", "Tailwind.css", "Framer Motion", "Vite", "Git", "Vercel", "GitHub Pages"],
      logo: PortfolioLogo,
    },
  ];

  /* variants */
  const headingV = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const containerV = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const cardV = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 18 },
    },
  };

  return (
    <section
      id="projects"
      className="pt-10 scroll-mt-32 pb-24 px-6 max-w-6xl mx-auto text-white/90"
    >
      {/* heading */}
      <motion.h2
        variants={headingV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.55 }}
        className="text-4xl md:text-5xl font-extrabold mb-12 text-[#b9a6f1] text-center md:text-left"
      >
        Projects
      </motion.h2>

      {/* card grid */}
      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.55 }}
        className="grid md:grid-cols-2 gap-10"
      >
        {projects.map(({ title, desc, link, tech, logo }, i) => (
          <motion.a
            key={i}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            variants={cardV}
            className="group block bg-white/5 dark:bg-white/10 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-md hover:-translate-y-1 hover:shadow-lg transition"
          >
            {/* logo + title */}
            <div className="flex items-center gap-4 mb-4">
              <img
                src={logo}
                alt={`${title} logo`}
                className="w-12 h-12 rounded-lg object-contain shadow-sm"
              />
              <h3 className="text-2xl font-bold text-[#b9a6f1]">{title}</h3>
            </div>

            <p className="text-gray-300 mb-4">{desc}</p>

            {/* tech badges */}
            <div className="flex flex-wrap gap-2">
              {tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2 py-1 bg-[#6a569e]/30 rounded-full text-[#e4ddf8]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 text-[#6a569e] font-semibold group-hover:underline">
              View Project ↗
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
