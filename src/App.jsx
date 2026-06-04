import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';

import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('dark');
    localStorage.removeItem('portfolio-theme');
  }, []);

  return (
    <div className="min-h-screen relative bg-bgLight dark:bg-bgDark text-slate-600 dark:text-slate-350 transition-colors duration-300 overflow-x-hidden">
      {/* Background radial overlay mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.06),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))] pointer-events-none -z-20" />

      {/* Navigation Sticky Bar */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="relative">
        <Hero />
        
        {/* Section Dividers / Spacers for premium flow */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200/50 to-transparent dark:via-slate-800/40" />
        <About />

        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200/50 to-transparent dark:via-slate-800/40" />
        <Skills />

        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200/50 to-transparent dark:via-slate-800/40" />
        <Projects />


        <Education />

        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200/50 to-transparent dark:via-slate-800/40" />
        <Certifications />

        <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200/50 to-transparent dark:via-slate-800/40" />
        <Contact />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
