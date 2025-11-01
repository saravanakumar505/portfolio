import { EXPERIENCES } from "../constants";
import { motion } from "framer-motion";

const Experience = () => {
  return (
   <div className="relative border-l-2 border-purple-700 pl-6 space-y-10">
  {EXPERIENCES.map((exp, i) => (
    <motion.div
      key={i}
      whileInView={{ opacity: 1, x: 0 }}
      initial={{ opacity: 0, x: -60 }}
      transition={{ duration: 0.6, delay: i * 0.2 }}
      className="bg-neutral-900/50 rounded-xl p-6 border border-neutral-800 shadow-sm hover:border-purple-700 transition-colors duration-300"
    >
      <p className="text-xs text-neutral-400">{exp.year}</p>
      <h6 className="text-lg font-semibold text-white">
        {exp.role} - <span className="text-purple-400">{exp.company}</span>
      </h6>
      <p className="mt-2 text-neutral-400">{exp.description}</p>
      <div className="mt-3 flex flex-wrap">
        {exp.technologies.map((tech, index) => (
          <span
            key={index}
            className="mr-2 mt-2 rounded bg-purple-950/40 px-3 py-1 text-xs text-purple-300 border border-purple-800/30"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  ))}
</div>

   
  );
};

export default Experience;
