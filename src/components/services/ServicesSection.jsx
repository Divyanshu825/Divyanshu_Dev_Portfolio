import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layers, Smartphone, Network, LayoutDashboard, Sparkles, ArrowRight, Check } from 'lucide-react';
import { servicesData } from '../../data/portfolioData';

const SERVICE_ICONS = {
  Globe,
  Layers,
  Smartphone,
  Network,
  LayoutDashboard,
  Sparkles
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-28 bg-[#F1F2F6] dark:bg-[#0B0F1D] text-slate-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-600/5 dark:bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-96 h-96 rounded-full bg-cyan-500/5 dark:bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOLUTIONS &amp; EXPERTISE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Premium Digital{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 dark:from-purple-400 dark:via-pink-400 dark:to-cyan-400">
              Services &amp; Offerings
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-base max-w-2xl mx-auto"
          >
            Tailored engineering services designed to turn bold ideas into high-converting, resilient digital products.
          </motion.p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = SERVICE_ICONS[service.icon] || Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative p-8 rounded-3xl bg-white dark:bg-[#101626]/80 border border-slate-200 dark:border-white/10 shadow-md dark:shadow-xl hover:border-purple-400 dark:hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Glow backdrop on hover */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/15 dark:group-hover:bg-purple-500/20 transition-all pointer-events-none" />

                <div>
                  {/* Service Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500/15 to-cyan-500/15 dark:from-purple-600/20 dark:to-cyan-500/20 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-purple-400 transition-all duration-300 shadow-inner">
                    <IconComponent className="w-7 h-7 text-cyan-600 dark:text-cyan-400 group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-3 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors">
                    {service.title}
                  </h3>

                  {/* Short description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Feature checklist */}
                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                        <span className="w-4 h-4 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Inquiry CTA */}
                <a
                  href="#contact"
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-gradient-to-r hover:from-purple-600 hover:to-cyan-600 hover:text-white text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all duration-300 group-hover:shadow-md"
                >
                  <span>Request This Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
