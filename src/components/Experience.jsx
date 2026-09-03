import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const controls = useAnimation();

  useEffect(() => {
    inView ? controls.start("visible") : controls.start("hidden");
  }, [inView, controls]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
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

  // Placeholder — replace with your actual clubs/societies from LinkedIn
  const roles = [
    {
      title: "Role Title",
      org: "Club / Society Name",
      period: "20XX – 20XX",
      details: "Replace with a short description of what you did in this role.",
    },
  ];

  return (
    <section id="experience" ref={ref} className="py-24 px-6 max-w-6xl mx-auto text-white/90">
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold mb-2 text-[#b9a6f1] text-center md:text-left"
        variants={heading}
        initial="hidden"
        animate={controls}
      >
        Co-curricular Experience
      </motion.h2>
      <motion.p
        className="text-gray-400 mb-12 text-center md:text-left"
        variants={heading}
        initial="hidden"
        animate={controls}
      >
        I'm just starting out professionally — here's where I've grown through clubs, societies, and hands-on activities.
      </motion.p>

      <motion.div
        className="relative border-l-2 border-[#6a569e]/40 pl-6 space-y-12"
        variants={container}
        initial="hidden"
        animate={controls}
      >
        {roles.map(({ title, org, period, details }, i) => (
          <motion.div key={i} variants={card} className="relative group">
            <motion.span
              variants={dot}
              className="absolute -left-[17px] top-2 w-4 h-4 rounded-full bg-[#6a569e] shadow-lg"
            />
            <div className="bg-white/5 dark:bg-white/10 p-6 rounded-xl border border-white/10 backdrop-blur-sm transition shadow-md group-hover:-translate-y-1 group-hover:shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold text-[#b9a6f1]">{title}</h3>
                <span className="text-sm text-gray-400 italic">{period}</span>
              </div>
              <p className="text-gray-300 font-medium">{org}</p>
              <p className="text-gray-400 mt-2 text-sm">{details}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
