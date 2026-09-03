// components/Skills.jsx
import { motion } from "framer-motion";

export default function Skills() {
  const groups = [
    {
      title: "Development",
      skills: [
        "React.js",
        "JavaScript",
        "Python",
        "FastAPI",
        "PHP",
        "MySQL",
        "Tailwind CSS",
        "Material UI",
        "Framer Motion",
        "AWS (EC2)",
        "Vite",
        "Git & GitHub",
      ],
    },
    {
      title: "Design & Tools",
      skills: ["Adobe Illustrator", "CorelDRAW", "Canva"],
    },
  ];

  const headingV = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const containerV = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };

  const groupV = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 16 },
    },
  };

  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto text-white/90">
      <motion.h2
        variants={headingV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.55 }}
        className="text-4xl md:text-5xl font-extrabold mb-12 text-[#b9a6f1] text-center md:text-left"
      >
        Skills
      </motion.h2>

      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.4 }}
        className="grid md:grid-cols-2 gap-8"
      >
        {groups.map(({ title, skills }) => (
          <motion.div
            key={title}
            variants={groupV}
            className="bg-white/5 dark:bg-white/10 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-md"
          >
            <h3 className="text-xl font-bold text-[#b9a6f1] mb-4">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="text-sm px-3 py-1.5 bg-[#6a569e]/30 rounded-full text-[#e4ddf8]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
