import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, X } from 'lucide-react';

const Leetcode = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="currentColor"
    {...props}
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.777 9.778a3.75 3.75 0 0 0 0 5.304l2.21 2.21a1.16 1.16 0 0 0 1.64 0l9.778-9.778a3.75 3.75 0 0 0 0-5.304l-2.21-2.21a1.372 1.372 0 0 0-.98-.414zM12.43 1.39l2.21 2.21a2.38 2.38 0 0 1 0 3.366l-9.778 9.778a.17.17 0 0 1-.24 0l-2.21-2.21a2.38 2.38 0 0 1 0-3.366L12.19 1.404a.17.17 0 0 1 .24 0zM8.36 12.016a1.395 1.395 0 0 0-.986.41l-1.576 1.576a1.16 1.16 0 0 0 0 1.64l4.131 4.13a3.75 3.75 0 0 0 5.305 0l1.575-1.575a1.16 1.16 0 0 0 0-1.64l-4.13-4.13a1.394 1.394 0 0 0-.987-.411zm.34.976l4.13 4.13a.17.17 0 0 1 0 .24l-1.575 1.575a2.38 2.38 0 0 1-3.366 0l-4.13-4.13a.17.17 0 0 1 0-.24l1.576-1.576a2.38 2.38 0 0 1 3.366 0z" />
  </svg>
);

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

const Linkedin = (props) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5 text-primary" />,
      label: "Email",
      value: "Send an Email",
      link: "mailto:pranavshankar1221@gmail.com"
    },
    {
      icon: <Linkedin className="h-5 w-5 text-[#0A66C2]" />,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      link: "https://www.linkedin.com/in/pranav-shankar-/"
    },
    {
      icon: <Github className="h-5 w-5 text-slate-800 dark:text-white" />,
      label: "GitHub",
      value: "View GitHub Profile",
      link: "https://github.com/pranavshankar1221"
    },
    {
      icon: <Leetcode className="h-5 w-5 text-[#FFA116]" />,
      label: "LeetCode",
      value: "View LeetCode Profile",
      link: "https://leetcode.com/u/Pranavshankar21/"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '2a4ae47b-fb6e-48fc-9311-f416ffa35c3a',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Contact: ${formData.name}`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setFormData({ name: '', email: '', message: '' });
        setShowToast(true);
        setTimeout(() => setShowToast(false), 4000);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Failed to send message. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-primary/5 dark:bg-primary/5 blur-[120px] pointer-events-none" />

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
            Get In Touch
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '80px' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Left Column: Info & Description */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left"
          >
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Let's Build Something <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Amazing Together
                </span>
              </h3>
              <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-md">
                I'm open to internships, freelance work, collaborations, and software development opportunities. Fill out the form or reach out directly via my socials.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <a
                  key={idx}
                  href={info.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-2xl glass-card border border-slate-200/40 dark:border-slate-800/40 shadow-sm hover:scale-[1.01] active:scale-[0.99] hover:bg-slate-50 dark:hover:bg-slate-850 transition-all duration-200"
                >
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 shadow-sm flex-shrink-0">
                    {info.icon}
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-0.5">
                      {info.label}
                    </span>
                    <span className="text-sm font-bold text-slate-800 dark:text-white truncate block">
                      {info.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl glass-effect border border-slate-200/50 dark:border-slate-800/50 shadow-xl text-left h-full relative">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border text-slate-800 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                      errors.name
                        ? 'border-red-500/50 focus:ring-red-500/30'
                        : 'border-slate-200 dark:border-slate-800 focus:border-primary/50'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs font-semibold text-red-500">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border text-slate-800 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all ${
                      errors.email
                        ? 'border-red-500/50 focus:ring-red-500/30'
                        : 'border-slate-200 dark:border-slate-800 focus:border-primary/50'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs font-semibold text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="How can I help you?"
                    className={`w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border text-slate-800 dark:text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none ${
                      errors.message
                        ? 'border-red-500/50 focus:ring-red-500/30'
                        : 'border-slate-200 dark:border-slate-800 focus:border-primary/50'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs font-semibold text-red-500">{errors.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center space-x-2 px-6 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/10 hover:shadow-primary/25 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:scale-100 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </motion.div>

        </div>

      </div>

      {/* Floating Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 px-5 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Message Sent!</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Thank you, I'll get back to you shortly.</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="p-1 text-slate-400 hover:text-slate-650 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Contact;
