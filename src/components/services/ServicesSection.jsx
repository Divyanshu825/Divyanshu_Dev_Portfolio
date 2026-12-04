import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layers, Smartphone, Network, LayoutDashboard, Sparkles, ArrowRight, Check } from 'lucide-react';
import { servicesData } from '../../data/portfolioData';

// Map icon strings to Lucide components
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
      className="relative py-28 bg-[#0B0F1D] dark:bg-[#0B0F1D] light:bg-[#F1F5F9] text-white dark:text-white light:text-slate-900 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 light:bg-cyan-100 border border-cyan-500/20 text-cyan-400 dark:text-cyan-400 light:text-cyan-700 text-xs font-mono mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOLUTIONS &amp; EXPERTISE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white dark:text-white light:text-slate-900 mb-4"
          >
            Premium Digital{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              Services &amp; Offerings
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 dark:text-slate-400 light:text-slate-600 text-base max-w-2xl mx-auto"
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
                className="group relative p-8 rounded-3xl bg-[#101626]/80 dark:bg-[#101626]/80 light:bg-white border border-white/5 dark:border-white/5 light:border-slate-200 shadow-xl hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Glow backdrop on hover */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all pointer-events-none" />

                <div>
                  {/* Service Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-purple-400 transition-all duration-300 shadow-inner">
                    <IconComponent className="w-7 h-7 text-cyan-400 group-hover:text-purple-300 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold font-display text-white dark:text-white light:text-slate-900 mb-3 group-hover:text-purple-300 dark:group-hover:text-purple-300 light:group-hover:text-purple-700 transition-colors">
                    {service.title}
                  </h3>

                  {/* Short description */}
                  <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 mb-6 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  {/* Feature checklist */}
                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-300 dark:text-slate-300 light:text-slate-600">
                        <span className="w-4 h-4 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 mt-0.5">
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
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 dark:bg-white/5 light:bg-slate-100 hover:bg-gradient-to-r hover:from-purple-600 hover:to-cyan-600 hover:text-white text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 transition-all duration-300 group-hover:shadow-md"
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
