// components/Achievements.jsx
import { motion } from "framer-motion";

export default function Achievements() {
  // Placeholder — replace with your actual achievements/awards
  const achievements = [
    {
      title: "Achievement Title",
      issuer: "Issuing Organization",
      date: "20XX",
      details: "Replace with a short description of this achievement.",
    },
  ];

  const headingV = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const containerV = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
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
    <section id="achievements" className="py-24 px-6 max-w-6xl mx-auto text-white/90">
      <motion.h2
        variants={headingV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.55 }}
        className="text-4xl md:text-5xl font-extrabold mb-12 text-[#b9a6f1] text-center md:text-left"
      >
        Achievements
      </motion.h2>

      <motion.div
        variants={containerV}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.4 }}
        className="grid md:grid-cols-2 gap-6"
      >
        {achievements.map(({ title, issuer, date, details }, i) => (
          <motion.div
            key={i}
            variants={cardV}
            className="bg-white/5 dark:bg-white/10 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-md hover:-translate-y-1 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-xl font-bold text-[#b9a6f1]">{title}</h3>
              <span className="text-sm text-gray-400 italic">{date}</span>
            </div>
            <p className="text-gray-300 font-medium">{issuer}</p>
            <p className="text-gray-400 mt-2 text-sm">{details}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
