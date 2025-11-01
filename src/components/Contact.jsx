import { CONTACT } from "../constants";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="border-t border-neutral-800 bg-neutral-950 py-20 text-center">
      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-5xl font-bold text-purple-400 drop-shadow-md"
      >
        Get in Touch
      </motion.h2>

      <div className="max-w-xl mx-auto space-y-6 text-neutral-300 tracking-tight">
        <motion.p
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.6 }}
          className="text-lg text-neutral-400"
        >
          📍 {CONTACT.address}
        </motion.p>

        <motion.p
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.6 }}
          className="text-lg text-neutral-400"
        >
          📞 {CONTACT.phoneNo}
        </motion.p>

        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          // href={`mailto:${CONTACT.email}`}
          className="inline-block text-purple-400 border-b border-purple-600 hover:text-purple-300 hover:border-purple-400 transition-all duration-300 text-lg"
        >
          ✉️ {CONTACT.email}
        </motion.a>
      </div>

      
    </div>
  );
};

export default Contact;
