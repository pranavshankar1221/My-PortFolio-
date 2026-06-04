import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Brain, Code, Cpu, Database, Server, Star } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  // Tech items for floating effect on developer card
  const floatingTech = [
    { icon: <Brain className="h-6 w-6 text-accent" />, className: "top-4 -left-6 bg-accent-light/10 dark:bg-accent/20 border-accent/20" },
    { icon: <Code className="h-6 w-6 text-primary" />, className: "bottom-12 -left-10 bg-primary-light/10 dark:bg-primary/20 border-primary/20" },
    { icon: <Cpu className="h-6 w-6 text-secondary" />, className: "-top-8 left-24 bg-secondary-light/10 dark:bg-secondary/20 border-secondary/20" },
    { icon: <Server className="h-6 w-6 text-emerald-500" />, className: "top-20 -right-6 bg-emerald-500/10 dark:bg-emerald-500/20 border-emerald-500/20" },
    { icon: <Database className="h-6 w-6 text-amber-500" />, className: "bottom-24 -right-10 bg-amber-500/10 dark:bg-amber-500/20 border-amber-500/20" },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-28 flex items-center justify-center overflow-hidden">
      {/* Background ambient glowing blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary/20 dark:bg-primary/10 blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/20 dark:bg-accent/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Side: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center space-y-8"
          >
            {/* Status Badge */}
            <motion.div variants={itemVariants} className="self-start">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold glass-effect border border-slate-200/60 dark:border-slate-800/60 text-slate-700 dark:text-slate-300">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Available for Opportunities
              </span>
            </motion.div>

            {/* Main Header */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] text-left">
                Software Engineer & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-x bg-[length:200%_auto]">
                  AI Developer
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300 text-left">
                Building scalable web applications, AI-powered products, and cloud solutions.
              </p>
              <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl text-left leading-relaxed">
                Passionate developer focused on creating impactful digital experiences using modern technologies, machine learning, and cloud platforms.
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-medium shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://drive.google.com/drive/folders/1mDOeVgMN3TmhWlo87TwsSleCU_C5nTmL?usp=drive_link"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl glass-effect text-slate-800 dark:text-white font-medium hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side: Premium Developer Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 80, delay: 0.4 }}
            className="lg:col-span-5 flex justify-center items-center relative mt-12 lg:mt-0"
          >
            {/* Card Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-secondary/5 to-accent/10 rounded-3xl blur-2xl transform rotate-6 pointer-events-none" />

            {/* Main Interactive Card */}
            <div className="relative w-full max-w-[360px] p-8 rounded-3xl glass-effect border border-slate-200/50 dark:border-slate-800/50 shadow-2xl relative">

              {/* Animated Gradient Border (Simulated with absolute inset element behind) */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl opacity-30 blur-[2px] -z-10" />

              {/* Floating Tech Icons */}
              {floatingTech.map((tech, idx) => (
                <motion.div
                  key={idx}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    delay: idx * 0.8,
                    ease: "easeInOut"
                  }}
                  className={`absolute border p-2.5 rounded-2xl shadow-md ${tech.className}`}
                >
                  {tech.icon}
                </motion.div>
              ))}

              {/* Avatar Initial Circle */}
              <div className="flex justify-center mb-6">
                <div className="relative p-1 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent shadow-xl">
                  <div className="w-28 h-28 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
                    <span className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      PS
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="text-center space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Pranav Shankar</h3>
                  <p className="text-sm font-semibold text-primary">Software Engineer</p>
                </div>

                {/* Simulated Terminal UI Line */}
                <div className="bg-slate-950/90 rounded-2xl p-4 text-left font-mono text-xs text-slate-300 border border-slate-800/60 shadow-inner">
                  <div className="flex items-center space-x-1.5 mb-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-slate-500">{"// tech_stack.json"}</p>
                    <p><span className="text-secondary-light">const</span> skills = [</p>
                    <p className="pl-4">"<span className="text-accent-light">FastAPI</span>", "<span className="text-accent-light">NodeJS</span>",</p>
                    <p className="pl-4">"<span className="text-accent-light">Python</span>", "<span className="text-accent-light">Docker</span>"</p>
                    <p>];</p>
                    <p className="text-emerald-400 mt-2">✨ status = 'Building...'</p>
                  </div>
                </div>

                {/* Card Rating Badges */}
                <div className="flex items-center justify-center space-x-2 pt-2 text-xs text-slate-500 dark:text-slate-400">
                  <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Continuous Learner</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
