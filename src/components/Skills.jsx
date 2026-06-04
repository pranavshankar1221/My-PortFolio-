import React from 'react';
import { motion } from 'framer-motion';
import { FaAws } from 'react-icons/fa';
import { Brain, Bot } from 'lucide-react';
import {
  SiPython,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiOpenai,
  SiDocker,
  SiMysql,
  SiMongodb,
  SiFastapi,
} from 'react-icons/si';
import './Skills.css';

// Technology data grouped for the portfolio
const techData = [
  { name: 'Python', icon: SiPython },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'OpenAI', icon: SiOpenai },
  { name: 'AWS', icon: FaAws },
  { name: 'Docker', icon: SiDocker },
  { name: 'MySQL', icon: SiMysql },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'PyTorch', icon: SiPytorch },
  { name: 'TensorFlow', icon: SiTensorflow },
  { name: 'Scikit-Learn', icon: SiScikitlearn },
  { name: 'Machine Learning', icon: Brain },
  { name: 'Agentic AI', icon: Bot },
];

const Skills = () => {
  return (
    <section id="skills" className="tech-section">
      {/* Section Title */}
      <div className="tech-container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="tech-title"
        >
          Tech Stack
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="tech-subtitle"
        >
          Technologies I use to build scalable applications, AI solutions, and cloud‑native systems.
        </motion.p>
      </div>

      {/* Tech Grid */}
      <motion.div
        className="tech-grid"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.05 },
          },
        }}
      >
        {techData.map((tech) => {
          const Icon = tech.icon;
          return (
            <motion.div
              key={tech.name}
              className="tech-item"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05 }}
            >
              <Icon className="tech-icon" />
              <span className="tech-name">{tech.name}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Skills;
