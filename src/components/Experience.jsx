import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";

export default function Experience() {
  /* ---------------- intersection observer ---------------- */
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.5 });
  const controls = useAnimation();

  /* replay when section enters & reset when it leaves */
  useEffect(() => {
    inView ? controls.start("visible") : controls.start("hidden");
  }, [inView, controls]);

  /* variants */
  const heading = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const card = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 90, damping: 14, delay: 0.2 },
    },
  };

  /* clickable re‑trigger */
  const runAgain = () => {
    controls.start("hidden").then(() => controls.start("visible"));
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-32 px-6 max-w-6xl mx-auto text-white/90 flex flex-col items-center justify-center text-center"
    >
      <motion.h2
        variants={heading}
        initial="hidden"
        animate={controls}
        className="text-4xl md:text-5xl font-extrabold mb-6 text-[#b9a6f1]"
      >
        Experience
      </motion.h2>

      <motion.div
        variants={card}
        initial="hidden"
        animate={controls}
        onClick={runAgain}
        className="cursor-pointer select-none bg-white/5 dark:bg-white/10 border border-white/10 rounded-xl px-8 py-12 max-w-xl shadow-lg backdrop-blur-md"
      >
        <p className="text-lg md:text-xl text-gray-300 font-medium">
          This space is reserved for my upcoming professional journey.
        </p>
        <p className="mt-2 text-gray-400 text-sm">
          I’m actively learning, building, and preparing for the right opportunity to make an impact.
        </p>

        <div className="mt-6 animate-pulse">
          <svg
            className="mx-auto w-10 h-10 text-[#6a569e]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-gray-500 mt-2">I’ll update this section as soon as the journey begins!</p>
        </div>
      </motion.div>
    </section>
  );
}
