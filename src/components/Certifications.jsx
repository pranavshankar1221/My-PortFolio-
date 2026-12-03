import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../data/certifications';
import { Award, ShieldCheck, CheckCircle2, Terminal, Cloud, ExternalLink, Building2 } from 'lucide-react';

const OracleLogo = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4">
    <rect x="3" y="7" width="18" height="10" rx="5" />
  </svg>
);

const TataLogo = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
    <path d="M4 6h16v2.6h-6.6V18h-2.8V8.6H4V6z" />
  </svg>
);

const getCertIcon = (iconName) => {
  switch (iconName) {
    case 'Oracle':
      return (
        <div className="p-3.5 rounded-2xl bg-[#F80000]/10 text-[#F80000] dark:bg-[#F80000]/15">
          <OracleLogo />
        </div>
      );
    case 'Tata':
      return (
        <div className="p-3.5 rounded-2xl bg-[#0066B2]/10 text-[#0066B2] dark:bg-[#0066B2]/20 dark:text-[#38BDF8]">
          <TataLogo />
        </div>
      );
    case 'CCARF':
      return (
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <ShieldCheck className="h-6 w-6" />
        </div>
      );
    case 'A':
      return (
        <div className="p-3.5 rounded-2xl bg-[#FF9900]/10 text-[#FF9900]">
          <Cloud className="h-6 w-6" />
        </div>
      );
    case 'Azure':
      return (
        <div className="p-3.5 rounded-2xl bg-[#0078D4]/10 text-[#0078D4]">
          <Cloud className="h-6 w-6" />
        </div>
      );
    case 'Gcp':
      return (
        <div className="p-3.5 rounded-2xl bg-[#4285F4]/10 text-[#4285F4]">
          <Cloud className="h-6 w-6" />
        </div>
      );
    case 'Docker':
      return (
        <div className="p-3.5 rounded-2xl bg-[#2496ED]/10 text-[#2496ED]">
          <Terminal className="h-6 w-6" />
        </div>
      );
    case 'Code':
      return (
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-500">
          <CheckCircle2 className="h-6 w-6" />
        </div>
      );
    default:
      return (
        <div className="p-3.5 rounded-2xl bg-primary/10 text-primary">
          <Award className="h-6 w-6" />
        </div>
      );
  }
};

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-slate-50/50 dark:bg-slate-900/30 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/5 dark:bg-primary/5 blur-[90px] pointer-events-none" />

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
            Certifications & Achievements
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '80px' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 shadow-md text-left flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
            >
              {/* Subtle top indicator line */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="space-y-4">
                {/* Header Icon + Date */}
                <div className="flex items-center justify-between">
                  {getCertIcon(cert.icon)}
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                    {cert.date}
                  </span>
                </div>

                {/* Certification Title & Issuer */}
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Building2 className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                    <span>{cert.issuer}</span>
                  </p>
                </div>
              </div>

              {/* Bottom Credential / Badge and Optional Verify Link */}
              <div className="mt-6 pt-4 border-t border-slate-200/40 dark:border-slate-800/60 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {cert.credentialId ? `ID: ${cert.credentialId}` : cert.badge || 'Verified Credential'}
                </span>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-bold text-primary hover:text-secondary transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
