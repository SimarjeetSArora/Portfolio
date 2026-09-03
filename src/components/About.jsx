// components/About.jsx
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

export default function About() {
  /** set up intersection observer */
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const controls = useAnimation();

  /** re‑run animation each time section re‑enters view */
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  /** animation variants */
  const container = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.15, duration: 0.7, ease: "easeOut" },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const paragraphs = [
    "Hello everyone, I’m Simarjeet Singh Arora,",
    "I've completed my Bachelor of Technology from Acropolis Institute of Technology & Research, Indore in Computer Science and Information Technology Department.",
    "From being an ambivert kid who quietly observed the world, to now building real-world digital solutions, my journey has been fueled by curiosity and hands-on learning. From my childhood days, I was very much immersed in tech — the curiosity of how things work defines me, from reverse engineering electronic items to building essential software. I've come a long way!",
    "Apart from my technical skills, I'm very much into design and aesthetics. during my college tenure I've worked in multiple clubs and societies, where I got to explore my creative side. I love creating visually appealing designs for social media, websites, and even for my own projects.",
    "My skillset lies ReactJS and FastAPI. apart from the technical side, I am also quite excelled in using graphic designing tools like Adobe Illustrator, Corel Draw and Canva.",
    "In my free time, I love reading books, writing journals, reciting poetry and doing photography. These are few of my hobbies apart from playing chess and cooking. I truly believe that these hobbies help me to stay creative and keep my mind fresh.",
    "I’m someone who values consistency over perfection. I may not always be the smartest in the room, but I will always show up, keep iterating, and keep growing. Whether it's about creating a solution or exploring how different tools and frameworks work."
  
       
  
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-6 max-w-6xl mx-auto text-white/90"
    >
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold mb-8 text-[#b9a6f1] text-center md:text-left"
        variants={item}
        initial="hidden"
        animate={controls}
      >
        About Me
      </motion.h2>

      <motion.div
        className="space-y-6 text-base md:text-lg leading-relaxed text-justify"
        variants={container}
        initial="hidden"
        animate={controls}
      >
        {paragraphs.map((text, i) => (
          <motion.p key={i} variants={item}>
            {text}
          </motion.p>
        ))}
      </motion.div>
    </section>
  );
}
