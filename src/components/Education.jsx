import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Education() {
  /* intersection observer */
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const controls = useAnimation();

  useEffect(() => {
    inView ? controls.start("visible") : controls.start("hidden");
  }, [inView, controls]);

  /* variants */
  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.18, delayChildren: 0.2 },
    },
  };

  const card = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  const dot = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 12 },
    },
  };

  const heading = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  /* education data */
  const schools = [
    {
      title: "B.Tech: Computer Science & Information Technology",
      school: "Acropolis Institute of Technology & Research, Indore",
      period: "2022 – 2025",
      details: "Focused on full‑stack development, explored tools and utilities, and had been a part of various projects.",
    },
    {
      title: "Diploma: Computer Science & Engineering",
      school: "Ujjain Polytechnic College, Ujjain",
      period: "2019 – 2022",
      details: "Introduced to core Computer Science fundamentals, coding and project building.",
    },
    {
      title: "Senior Secondary",
      school: "St. Thomas School, Ujjain",
      period: "2018 – 2019",
      details: "Completed 10th standard from an ICSE board school with a good grasp in Core Java.",
    },
  ];

  return (
    <section id="education" ref={ref} className="py-24 px-6 max-w-6xl mx-auto text-white/90">
      {/* heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold mb-12 text-[#b9a6f1] text-center md:text-left"
        variants={heading}
        initial="hidden"
        animate={controls}
      >
        Education
      </motion.h2>

      {/* timeline */}
      <motion.div
        className="relative border-l-2 border-[#6a569e]/40 pl-6 space-y-12"
        variants={container}
        initial="hidden"
        animate={controls}
      >
        {schools.map(({ title, school, period, details }, i) => (
          <motion.div key={i} variants={card} className="relative group">
            {/* animated dot */}
            <motion.span
              variants={dot}
              className="absolute -left-[17px] top-2 w-4 h-4 rounded-full bg-[#6a569e] shadow-lg"
            />

            <div className="bg-white/5 dark:bg-white/10 p-6 rounded-xl border border-white/10 backdrop-blur-sm transition shadow-md group-hover:-translate-y-1 group-hover:shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold text-[#b9a6f1]">{title}</h3>
                <span className="text-sm text-gray-400 italic">{period}</span>
              </div>
              <p className="text-gray-300 font-medium">{school}</p>
              <p className="text-gray-400 mt-2 text-sm">{details}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
