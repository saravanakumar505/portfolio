import { HERO_CONTENT } from "../constants";
import { motion } from "framer-motion";

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, delay },
  },
});

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="border-b border-neutral-900 pb-20 lg:mb-32">
      <div className="flex flex-col items-center text-center px-6 lg:px-16">
        {/* Name */}
        <motion.h1
          variants={container(0)}
          initial="hidden"
          animate="visible"
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight"
        >
          <span className="text-white">Saravana </span>
          <span className="text-purple-500">Kumar</span>
        </motion.h1>
        

        {/* Role */}
        <motion.h3
          variants={container(0.4)}
          initial="hidden"
          animate="visible"
          className="mt-6 text-2xl sm:text-3xl font-light text-neutral-400"
        >
          Junior Full Stack Developer
        </motion.h3>

        {/* Description */}
        <motion.p
          variants={container(0.8)}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-2xl text-neutral-400 leading-relaxed font-light"
        >
          {HERO_CONTENT}
        </motion.p>

        
        {/* <motion.div
          variants={container(1.2)}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap justify-center gap-4"
        >         
        </motion.div> */}
      </div>
    </div>
  );
};

export default Hero;
