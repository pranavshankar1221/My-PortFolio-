import React from 'react';
import { motion } from 'framer-motion';
import { User, Brain, Code2, Cloud, GitBranch, Sparkles } from 'lucide-react';

const About = () => {
  const container = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  const pillars = [
    {
      icon: <Code2 className="h-5 w-5 text-primary" />,
      title: 'Full-Stack Engineering',
      desc: 'Building responsive React & TypeScript interfaces backed by fast Node.js and FastAPI services.',
      bg: 'bg-primary/10 dark:bg-primary/15',
    },
    {
      icon: <Brain className="h-5 w-5 text-accent" />,
      title: 'Applied & Edge AI',
      desc: 'Training and optimizing CNN, NLP, and LLM pipelines with TensorFlow, ONNX, and TFLite.',
      bg: 'bg-accent/10 dark:bg-accent/15',
    },
    {
      icon: <Cloud className="h-5 w-5 text-secondary" />,
      title: 'Cloud & DevOps',
      desc: 'Containerizing workloads with Docker, automating deployments, and designing reliable systems.',
      bg: 'bg-secondary/10 dark:bg-secondary/15',
    },
    {
      icon: <GitBranch className="h-5 w-5 text-emerald-500" />,
      title: 'Open Source & Research',
      desc: 'Contributing to AI dashboards, API schemas, and exploring modern agentic architectures.',
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    },
  ];

  return (
    <section id="about" className="py-20 bg-bgLight dark:bg-bgDark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Section Heading */}
          <div className="text-center mb-12">
            <motion.h2
              variants={item}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
            >
              About Me
            </motion.h2>
            <motion.div
              variants={item}
              className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
            />
          </div>

          {/* Main Card aligned to max-w-7xl */}
          <motion.div
            variants={item}
            className="glass-effect p-6 sm:p-10 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Avatar Header + Full-Width Narrative */}
              <div className="lg:col-span-6 space-y-5 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent flex items-center justify-center text-white shadow-lg shadow-primary/20">
                    <User className="h-10 w-10" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Pranav Shankar
                    </h3>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary dark:bg-primary/20">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Software Engineer & AI Developer</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    I am a passionate Software Engineer, AI & DevOps enthusiast with a strong foundation in full-stack development, cloud infrastructure, and machine learning. I enjoy turning complex ideas into fast, reliable products—from edge computer-vision models running on Raspberry Pi to clean, responsive React web applications.
                  </p>

                  <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                    Whether it&apos;s designing RESTful APIs with FastAPI and Node.js, optimizing inference pipelines with ONNX and TFLite, or containerizing services with Docker, I focus on writing maintainable code that delivers real-world impact. Outside of building projects, I explore emerging AI research and contribute to open-source communities.
                  </p>
                </div>
              </div>

              {/* Right Column: 2x2 Expertise Pillars */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:shadow-md transition-all duration-200 text-left space-y-2"
                  >
                    <div className={`inline-flex p-2.5 rounded-xl ${pillar.bg}`}>
                      {pillar.icon}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
