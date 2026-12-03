import React from 'react';
import { ArrowUpRight, Mail, FileText } from 'lucide-react';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LeetcodeIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.777 9.778a3.75 3.75 0 0 0 0 5.304l2.21 2.21a1.16 1.16 0 0 0 1.64 0l9.778-9.778a3.75 3.75 0 0 0 0-5.304l-2.21-2.21a1.372 1.372 0 0 0-.98-.414zM12.43 1.39l2.21 2.21a2.38 2.38 0 0 1 0 3.366l-9.778 9.778a.17.17 0 0 1-.24 0l-2.21-2.21a2.38 2.38 0 0 1 0-3.366L12.19 1.404a.17.17 0 0 1 .24 0zM8.36 12.016a1.395 1.395 0 0 0-.986.41l-1.576 1.576a1.16 1.16 0 0 0 0 1.64l4.131 4.13a3.75 3.75 0 0 0 5.305 0l1.575-1.575a1.16 1.16 0 0 0 0-1.64l-4.13-4.13a1.394 1.394 0 0 0-.987-.411zm.34.976l4.13 4.13a.17.17 0 0 1 0 .24l-1.575 1.575a2.38 2.38 0 0 1-3.366 0l-4.13-4.13a.17.17 0 0 1 0-.24l1.576-1.576a2.38 2.38 0 0 1 3.366 0z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/pranavshankar1221', icon: <GithubIcon /> },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pranav-shankar-/', icon: <LinkedinIcon /> },
    { label: 'X / Twitter', href: 'https://x.com/Pranav_1221', icon: <TwitterIcon /> },
    { label: 'LeetCode', href: 'https://leetcode.com/u/Pranavshankar21/', icon: <LeetcodeIcon /> },
  ];

  return (
    <footer className="relative bg-slate-50/80 dark:bg-slate-950/90 border-t border-slate-200/70 dark:border-slate-800/70 pt-14 pb-10 text-left font-sans transition-colors duration-300 overflow-hidden">
      {/* Subtle top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top CTA Strip */}
        <div className="glass-effect rounded-2xl p-6 sm:p-8 mb-12 border border-slate-200/60 dark:border-slate-800/60 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Open to Software & AI Engineering Opportunities</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Let&apos;s build something impactful together.
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://drive.google.com/drive/folders/1mDOeVgMN3TmhWlo87TwsSleCU_C5nTmL?usp=drive_link"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card border border-slate-200/70 dark:border-slate-700/70 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
            >
              <FileText className="h-4 w-4" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-md shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center space-x-2.5">
              <span className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-primary/20">
                P
              </span>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                Pranav Shankar
              </span>
            </a>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
              Software Engineer &amp; AI Developer focused on scalable full-stack web apps, Edge AI, and cloud-native systems.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="p-2.5 rounded-xl glass-card border border-slate-200/60 dark:border-slate-800/60 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href="mailto:pranavshankar1221@gmail.com"
                className="inline-flex items-center gap-2.5 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors break-all"
              >
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span>pranavshankar1221@gmail.com</span>
              </a>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Available for full-time roles, internships, and open-source collaborations.
              </p>
            </div>
          </div>
        </div>

        {/* Divider & Bottom Bar */}
        <div className="pt-6 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-slate-500 dark:text-slate-400">
          <p>© {currentYear} Pranav Shankar. All rights reserved.</p>
          <p>Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
