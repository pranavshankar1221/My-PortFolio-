import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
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
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen relative bg-bgLight dark:bg-bgDark text-slate-600 dark:text-slate-300 transition-colors duration-300 overflow-x-hidden">
      {/* Background radial overlay mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.06),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))] pointer-events-none -z-20" />

      {/* Navigation Sticky Bar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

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

      {/* Back to top floating button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25 hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}

export default App;
