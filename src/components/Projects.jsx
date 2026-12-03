import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects, openSourceContributions } from '../data/projects';
import { ExternalLink, Brain, ScanLine, Bot, ShoppingBag, FileText, Globe, GitPullRequest } from 'lucide-react';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Maps project ids to custom theme layouts for visual placeholders
const getProjectVisual = (id) => {
  switch (id) {
    case 1:
      return (
        <div className="w-full h-48 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative p-4 rounded-full bg-pink-500/10 border border-pink-500/20 glow-primary">
            <Brain className="h-10 w-10 text-pink-500" />
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 select-none">RESUME_ANALYZER_v1.0</div>
        </div>
      );
    case 2:
      return (
        <div className="w-full h-48 bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-cyan-500/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 glow-secondary">
            <ScanLine className="h-10 w-10 text-emerald-500" />
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 select-none">FRESHSCAN_ENGINE_CV</div>
        </div>
      );
    case 3:
      return (
        <div className="w-full h-48 bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-purple-500/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative p-4 rounded-full bg-violet-500/10 border border-violet-500/20 glow-accent">
            <Bot className="h-10 w-10 text-violet-500" />
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 select-none">AGENTIC_WORKFLOW_CLI</div>
        </div>
      );
    case 4:
      return (
        <div className="w-full h-48 bg-gradient-to-br from-amber-500/20 via-orange-500/20 to-red-500/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative p-4 rounded-full bg-amber-500/10 border border-amber-500/20">
            <ShoppingBag className="h-10 w-10 text-amber-500" />
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 select-none">SAAS_CART_STOREFRONT</div>
        </div>
      );
    case 5:
      return (
        <div className="w-full h-48 bg-gradient-to-br from-blue-500/20 via-indigo-500/20 to-slate-500/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative p-4 rounded-full bg-blue-500/10 border border-blue-500/20">
            <FileText className="h-10 w-10 text-blue-500" />
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 select-none">OCR_DOC_PIPELINE</div>
        </div>
      );
    case 6:
      return (
        <div className="w-full h-48 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative p-4 rounded-full bg-primary/10 border border-primary/20 glow-primary">
            <Globe className="h-10 w-10 text-primary" />
          </div>
          <div className="absolute bottom-2 right-2 text-[10px] font-mono text-slate-400 select-none">VITE_PORTFOLIO_CORE</div>
        </div>
      );
    default:
      return (
        <div className="w-full h-48 bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
          <FileText className="h-10 w-10 text-slate-400" />
        </div>
      );
  }
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Ambient backgrounds */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-accent/5 dark:bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white"
          >
            Featured Projects
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '80px' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
          />

          {/* Category Filter Pills */}
          {categories.length > 2 && (
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-md shadow-primary/20'
                      : 'glass-effect text-slate-600 dark:text-slate-300 hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl glass-effect border border-slate-200/50 dark:border-slate-800/50 shadow-lg overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-300 relative"
            >
              
              {/* Card visual header */}
              <div className="overflow-hidden border-b border-slate-200/40 dark:border-slate-800/40 bg-slate-950/20">
                {getProjectVisual(project.id)}
              </div>

              {/* Card content */}
              <div className="p-6 flex-grow flex flex-col justify-between text-left space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-primary">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors duration-250">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech stacks */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[11px] font-semibold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card footer buttons */}
              <div className="px-6 pb-6 pt-3 border-t border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors duration-200"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-semibold text-primary hover:text-secondary transition-colors duration-200"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>

            </motion.div>
          ))}
        </div>

        {/* Open Source Contributions Heading */}
        <div className="text-center mt-24 mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
          >
            Open Source Contributions
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '60px' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Contributions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {openSourceContributions.map((contrib, idx) => (
            <motion.div
              key={contrib.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl glass-effect border border-slate-200/50 dark:border-slate-800/50 shadow-lg overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all duration-300 relative p-6 text-left"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                    <GitPullRequest className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500">
                    {contrib.pr}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-secondary">
                    {contrib.repo}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors duration-250">
                    {contrib.title}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {contrib.description}
                  </p>
                </div>

                {/* Tech stacks */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {contrib.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[11px] font-semibold rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-slate-200/10 dark:border-slate-800/50 flex items-center justify-between">
                <a
                  href={contrib.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors duration-200"
                >
                  <Github className="h-4 w-4" />
                  <span>View PR</span>
                </a>
                <a
                  href={contrib.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-primary hover:text-secondary transition-colors"
                >
                  <span>Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
