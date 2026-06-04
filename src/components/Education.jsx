import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const degrees = [
    {
      period: "2024 - 2028",
      degree: "B.E CSE (AIML)",
      institution: "Anna University",
      desc: "Specializing in Software Engineering and Advanced Database Management Systems. Key coursework includes Advanced Web Technologies, Distributed Systems, Cloud Architecture, and Software Project Management.",
      score: "Active GPA: 8.0/10"
    },
    {
      period: "2022 - 2024",
      degree: "HSC (12th Grade)",
      institution: "SRV Innovatice Senior Secondary School (CBSE)",
      desc: "Completed Higher Secondary Certificate in Bio-Math Stream. Focused on Mathematics, Biology, Physics, and Chemistry.",
      score: "Score: 86%"
    },
    {
      period: "2021 - 2022",
      degree: "SSLC (10th Grade)",
      institution: "AKR Academy School (CBSE)",
      desc: "Completed Secondary School Leaving Certificate with distinction. Strong foundation in core subjects including Mathematics, Science, Social Science, and English.",
      score: "Score: 82%"
    }
  ];

  return (
    <section id="education" className="py-20 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full bg-accent/5 dark:bg-accent/5 blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            Education
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '80px' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Timeline Grid layout for Education */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {degrees.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-3xl glass-effect border border-slate-200/50 dark:border-slate-800/50 shadow-md text-left flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
            >
              {/* Corner accent glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/10 to-accent/5 opacity-30 blur-xl group-hover:scale-150 transition-transform duration-500" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-secondary/15 text-secondary">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3 w-3" />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                    {edu.degree}
                  </h3>
                  {edu.specialization && (
                    <span className="text-xs font-semibold text-slate-455 block mb-1">
                      Specialization: {edu.specialization}
                    </span>
                  )}
                  <p className="text-xs font-semibold text-primary/80">
                    {edu.institution}
                  </p>
                </div>

                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {edu.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/35 dark:border-slate-800/50 flex items-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-350">
                <Award className="h-4 w-4 text-accent" />
                <span>{edu.score}</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
