import { PROJECTS } from "../constants";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <div className="border-b border-neutral-800 bg-neutral-950 py-16">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -60 }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center text-5xl font-bold text-purple-400 drop-shadow-md"
      >
        Projects
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 lg:px-20">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 shadow-md backdrop-blur-sm hover:shadow-purple-500/20 transition-all duration-300"
          >
            {/* Project Image */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="overflow-hidden rounded-xl mb-6"
            >
              <img
                src={project.image}
                alt={project.title}
                className="rounded-xl w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </motion.div>

            {/* Project Info */}
            <h6 className="text-xl font-semibold text-white mb-2">
              {project.title}
            </h6>
            <p className="text-neutral-400 mb-4">{project.description}</p>

            {/* Technologies */}
            <div className="flex flex-wrap mt-2">
              {project.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="mr-2 mt-2 rounded-full border border-purple-800/40 bg-purple-900/20 px-3 py-1 text-xs font-medium text-purple-300 hover:bg-purple-800/40 transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Optional Overlay (for link/hover effect) */}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/40 flex items-center justify-center text-purple-300 font-medium transition-all duration-300"
              >
                View Project →
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
