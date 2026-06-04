import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, Star } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      period: "2025 - Present",
      role: "Software Developer",
      company: "Freelance & Open Source Projects",
      desc: "Architecting responsive frontends, designing client databases, and integrating advanced generative AI pipelines. Focused on shipping clean codebases using React, Node.js, and cloud hosting.",
      highlights: ["Deployed 5+ scalable React apps", "Implemented custom LLM agents", "Optimized Webpack/Vite build speeds"]
    },
    {
      period: "2024 - 2025",
      role: "AI & ML Projects Developer",
      company: "Innovation Lab & Open-Source Contributions",
      desc: "Researched and integrated machine learning algorithms. Configured computer vision algorithms (object detection and classification) and integrated large language model (LLM) APIs with frontend interfaces.",
      highlights: ["Built FreshScan AI freshness detector", "Fine-tuned retrieval models (RAG)", "Processed large-scale tabular datasets"]
    },
    {
      period: "2023 - 2024",
      role: "Full Stack Development Learner & Builder",
      company: "Independent Developer Focus",
      desc: "Strengthened web fundamentals. Designed secure RESTful services, designed databases (MySQL, MongoDB), and created user dashboards. Cultivated agile design principles.",
      highlights: ["Built dynamic e-commerce frontend", "Implemented secure JWT Auth structures", "Created custom dashboard widgets"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50/50 dark:bg-slate-900/30 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-secondary/5 dark:bg-secondary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            Experience Journey
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '80px' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-12 max-w-3xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative text-left"
            >
              
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1 p-2 rounded-full bg-[#F8FAFC] dark:bg-[#0F172A] border-2 border-primary shadow-md">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>

              {/* Timeline Card */}
              <div className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 shadow-md relative hover:shadow-lg transition-all duration-300">
                
                {/* Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary dark:bg-primary/20">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{exp.period}</span>
                  </span>
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                    {exp.company}
                  </span>
                </div>

                {/* Role Header */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {exp.role}
                </h3>
                <p className="text-sm text-slate-650 dark:text-slate-355 mb-4 leading-relaxed">
                  {exp.desc}
                </p>

                {/* Highlights */}
                <div className="space-y-1.5">
                  {exp.highlights.map((hl, hlIdx) => (
                    <div key={hlIdx} className="flex items-start space-x-2 text-xs text-slate-500 dark:text-slate-400">
                      <Star className="h-3.5 w-3.5 text-secondary mt-0.5 flex-shrink-0 fill-secondary/20" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
