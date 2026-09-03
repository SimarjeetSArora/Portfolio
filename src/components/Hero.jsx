import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import Simar from "../assets/simar.webp";

export default function Hero() {
  /* set up Intersection Observer */
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.6 });
  const controls = useAnimation();

  /* replay animation each time section enters view */
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  /* variants */
  const fadeSlideLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative h-screen flex items-center px-6 md:px-30 bg-gradient-to-b from-[rgba(20,15,30,0.85)] via-black to-black text-white overflow-hidden"
    >
      <div className="z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full">
        {/* Left: animated text */}
        <motion.div
          className="space-y-6 text-center md:text-left"
          variants={fadeSlideLeft}
          initial="hidden"
          animate={controls}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            Hi, I’m{" "}
            <span className="text-[#b9a6f1]">Simarjeet Singh Arora</span>
          </h1>
          <p className="text-base md:text-xl text-white/80 max-w-md mx-auto md:mx-0">
            A passionate designer and developer driven by creativity, curiosity,
            and clean design. I build modern, purposeful applications that focus
            on solving real‑world problems.
          </p>
        </motion.div>
      </div>

      {/* Right: edge‑pinned SVG */}
      <div className="hidden md:block absolute right-0 top-3 h-full z-0">
        <img
          src={Simar}
          alt="Simarjeet Singh"
          className="h-full object-cover pointer-events-none select-none"
        />
      </div>
    </section>
  );
}
