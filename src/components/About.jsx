import React from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

const About = () => {
  const container = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="about" className="py-20 bg-bgLight dark:bg-bgDark">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.h2 variants={item} className="text-3xl font-bold text-center mb-8 text-slate-800 dark:text-slate-200">
          About Me
        </motion.h2>
        <motion.div variants={item} className="glass-effect p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-lg">
          <div className="flex flex-col md:flex-row items-center">
            <div className="flex-shrink-0 mb-6 md:mb-0 md:mr-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                <User className="h-16 w-16" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-4">
                I am a passionate AI & DevOps enthusiast with a strong background in full‑stack development, cloud infrastructure, and machine learning. I thrive on building scalable, performant solutions that blend cutting‑edge technologies with clean design.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                When I’m not coding, you’ll find me exploring new AI research, contributing to open‑source projects, or experimenting with serverless architectures.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
