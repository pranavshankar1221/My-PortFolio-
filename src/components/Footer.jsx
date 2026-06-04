import React from 'react';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 py-16 text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          
          {/* Column 1: Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2">
              <span className="h-9 w-9 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-primary/10">
                P
              </span>
              <span className="font-extrabold text-xl tracking-tight text-slate-900">
                Pranav Shankar
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              With a relentless focus on innovation and creativity, we're dedicated to empowering developers, dreamers, and visionaries to bring their ideas to life.
            </p>
          </div>

          {/* Column 2: Work (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 tracking-wide">Product</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#projects" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Projects
                </a>
              </li>
              <li>
                <a href="#projects" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Open Source
                </a>
              </li>
              <li>
                <a href="#experience" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Experience
                </a>
              </li>
              <li>
                <a href="#certifications" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Certifications
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: About (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 tracking-wide">Company</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#about" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Skills
                </a>
              </li>
              <li>
                <a href="#education" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Education
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Support / Resources (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 tracking-wide">Support</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#contact" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  Download Resume
                </a>
              </li>
              <li>
                <a href="https://github.com/pranavshankar1221" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  GitHub Profile
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/pranav-shankar-/" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-900 transition-colors block">
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <a href="mailto:[pranavshankar1221@gmail.com]" className="text-slate-500 hover:text-slate-900 transition-colors block truncate">
                  Chat Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Social Icons (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 tracking-wide">Social</h3>
            <div className="flex items-center space-x-4">
              <a
                href="https://x.com/Pranav_1221"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="text-slate-800 hover:text-slate-500 transition-colors duration-200"
              >
                <TwitterIcon />
              </a>
              <a
                href="https://github.com/pranavshankar1221"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-slate-800 hover:text-slate-500 transition-colors duration-200"
              >
                <GithubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/pranav-shankar-/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-slate-800 hover:text-slate-500 transition-colors duration-200"
              >
                <LinkedinIcon />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-slate-800 hover:text-slate-500 transition-colors duration-200"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

        </div>

        {/* Divider line */}
        <div className="border-t border-slate-100 my-8" />

        {/* Bottom copyright notice centered */}
        <div className="text-center text-sm font-medium text-slate-400">
          <p>© Copyright by Pranav Shankar</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
