import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Send, CheckCircle2, Copy, Check, Sparkles, MapPin, Clock, Github, Linkedin, Instagram, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalData } from '../../data/portfolioData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim() || formData.name.length < 2) {
      errs.name = 'Please provide your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.length < 3) {
      errs.subject = 'Please enter a clear subject line.';
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      errs.message = 'Please share a brief message (minimum 10 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF5E1A', '#FB923C', '#FBBF24', '#FFFFFF']
      });
    }, 1200);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative py-28 bg-[#F3EEE9] dark:bg-[#0D0603] text-slate-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Background warm ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] rounded-full bg-[#FF5E1A]/5 dark:bg-[#FF5E1A]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-amber-500/5 dark:bg-amber-500/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 dark:bg-[#FF5E1A]/10 border border-orange-200 dark:border-[#FF5E1A]/25 text-[#EA580C] dark:text-[#FF5E1A] text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>START A CONVERSATION</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Have an Idea?{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E1A] to-amber-500 dark:from-[#FF5E1A] dark:to-amber-300">
              Let&apos;s Build Something Amazing.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-stone-400 text-base max-w-2xl mx-auto"
          >
            Looking to kick off a new project, scale an existing platform, or just want to say hi? My inbox is always open.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contacts & Channels (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Quick Contact Card */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#140B06]/85 border border-stone-200 dark:border-white/10 shadow-md dark:shadow-xl space-y-6">
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                Contact Information
              </h3>

              {/* Email Address with One-Click Copy */}
              <div className="p-4 rounded-2xl bg-stone-100 dark:bg-white/5 border border-stone-200 dark:border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-[#FF5E1A]/15 text-[#EA580C] dark:text-[#FF5E1A] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-slate-500 dark:text-stone-400">Direct Email</p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {personalData.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-white dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 text-slate-600 dark:text-stone-300 hover:text-[#FF5E1A] border border-stone-200 dark:border-transparent transition-colors shrink-0"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {emailCopied ? <Check className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* WhatsApp Quick Chat */}
              <a
                href={personalData.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-between gap-3 group hover:border-emerald-400 dark:hover:border-emerald-500/50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400">Instant Chat</p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                      Message on WhatsApp
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Location & Status */}
              <div className="space-y-3 pt-2 text-xs text-slate-600 dark:text-stone-400">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FF5E1A] shrink-0" />
                  <span>{personalData.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Response Time: Typically under 2 hours</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-stone-200 dark:border-white/10">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-3">
                  Professional Profiles
                </p>
                <div className="flex gap-3">
                  <a
                    href={personalData.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 border border-stone-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-[#FF5E1A]" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personalData.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 border border-stone-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] transition-all"
                  >
                    <Github className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalData.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 border border-stone-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-stone-300 hover:text-[#FF5E1A] transition-all"
                  >
                    <Instagram className="w-4 h-4 text-[#FF5E1A]" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#140B06]/85 border border-stone-200 dark:border-white/10 shadow-md dark:shadow-xl relative">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/15">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-stone-400 max-w-md mx-auto">
                        Thank you for reaching out, {formData.name}. I&apos;ve received your note and will review it and reply within 2 hours.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({ name: '', email: '', subject: '', message: '' });
                        }}
                        className="px-6 py-2.5 rounded-full text-xs font-semibold bg-stone-100 dark:bg-white/5 hover:bg-stone-200 dark:hover:bg-white/10 text-slate-700 dark:text-stone-300 transition-colors"
                      >
                        Send Another Note
                      </button>
                      <a
                        href={personalData.whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-500 shadow-md shadow-emerald-600/30"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name Field */}
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2">
                          Your Name <span className="text-[#FF5E1A]">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Alex Morgan"
                          className={`w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-white/5 border ${
                            errors.name ? 'border-red-500' : 'border-stone-300 dark:border-white/10'
                          } text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-stone-500 text-sm focus:outline-none focus:border-[#FF5E1A] transition-colors`}
                        />
                        {errors.name && (
                          <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 font-mono">{errors.name}</p>
                        )}
                      </div>

                      {/* Email Field */}
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2">
                          Email Address <span className="text-[#FF5E1A]">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          className={`w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-white/5 border ${
                            errors.email ? 'border-red-500' : 'border-stone-300 dark:border-white/10'
                          } text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-stone-500 text-sm focus:outline-none focus:border-[#FF5E1A] transition-colors`}
                        />
                        {errors.email && (
                          <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 font-mono">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Subject Field */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2">
                        Subject <span className="text-[#FF5E1A]">*</span>
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. New MERN Stack Web & Mobile Project Inquiry"
                        className={`w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-white/5 border ${
                          errors.subject ? 'border-red-500' : 'border-stone-300 dark:border-white/10'
                        } text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-stone-500 text-sm focus:outline-none focus:border-[#FF5E1A] transition-colors`}
                      />
                      {errors.subject && (
                        <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 font-mono">{errors.subject}</p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-stone-400 mb-2">
                        Message <span className="text-[#FF5E1A]">*</span>
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, goals, deliverables, and timeline..."
                        className={`w-full px-4 py-3 rounded-xl bg-stone-50 dark:bg-white/5 border ${
                          errors.message ? 'border-red-500' : 'border-stone-300 dark:border-white/10'
                        } text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-stone-500 text-sm focus:outline-none focus:border-[#FF5E1A] transition-colors resize-none`}
                      />
                      {errors.message && (
                        <p className="text-red-500 dark:text-red-400 text-xs mt-1.5 font-mono">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2.5 py-4 rounded-full font-semibold text-sm text-white bg-[#FF5E1A] hover:bg-[#EA580C] shadow-xl shadow-orange-600/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Dispatching Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    {/* Backend integration readiness disclosure */}
                    <p className="text-[11px] text-center text-slate-500 dark:text-stone-400 font-mono">
                      🔒 Secure form validation active. Ready for EmailJS / SendGrid webhook delivery.
                    </p>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
