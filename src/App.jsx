import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Preloader from './components/common/Preloader';
import CustomCursor from './components/common/CustomCursor';
import Navbar from './components/common/Navbar';
import HeroSection from './components/hero/HeroSection';
import AboutSection from './components/about/AboutSection';
import SkillsSection from './components/skills/SkillsSection';
import ProjectsSection from './components/projects/ProjectsSection';
import ExperienceSection from './components/experience/ExperienceSection';
import ServicesSection from './components/services/ServicesSection';
import ProcessSection from './components/process/ProcessSection';
import ContactSection from './components/contact/ContactSection';
import Footer from './components/common/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      {/* High-Tech Futuristic Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* Custom Animated Magnetic Cursor for Desktop */}
      <CustomCursor />

      {/* Main Website Structure */}
      <div className="min-h-screen bg-[#080B14] dark:bg-[#080B14] light:bg-[#F8FAFC] text-[#F8FAFC] dark:text-[#F8FAFC] light:text-[#111827] transition-colors duration-300 relative selection:bg-purple-500/30 selection:text-purple-200">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <ServicesSection />
          <ProcessSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
