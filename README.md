# 🌌 Divyanshu Gupta - 3D Developer Portfolio Website

An award-winning, futuristic, animated 3D developer portfolio website built for **Divyanshu Gupta** — Full Stack MERN Stack Developer & Mobile App Developer.

![Portfolio Banner](https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop)

---

## ⚡ Tech Stack & Architecture

- **Core Framework**: React 18 & Vite
- **Styling & Theming**: Tailwind CSS with custom glassmorphism, glowing gradients, and full Dark / Light mode system
- **3D Graphics & WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei` (MeshDistortMaterial, 3D floating polyhedra, cosmic dust sparkles, interactive mouse tracking light)
- **Fluid Motion**: Framer Motion (page transitions, spring physics, rotating title animations, scroll-triggered reveals, magnetic buttons)
- **Micro-Interactions**: Custom magnetic cursor, `canvas-confetti` celebrations, interactive counters, and terminal simulation
- **Iconography**: Lucide React Icons

---

## 🎨 Color Palette

### Dark Theme (Default)
- **Background**: `#080B14`
- **Secondary Surface**: `#101626`
- **Primary Accent**: `#8B5CF6` (Vibrant Purple)
- **Secondary Accent**: `#06B6D4` (Electric Cyan)
- **Text**: `#F8FAFC`
- **Muted Text**: `#94A3B8`

### Light Theme
- **Background**: `#F8FAFC`
- **Secondary Surface**: `#FFFFFF`
- **Primary Accent**: `#7C3AED`
- **Secondary Accent**: `#0891B2`
- **Text**: `#111827`
- **Muted Text**: `#64748B`

---

## 🚀 Key Sections & Features

1. **Futuristic Preloader**: Dynamic asset loading counter with pulsing holographic brand emblem.
2. **Hero Section**:
   - Interactive 3D abstract distorted sphere + floating polyhedra (octahedron, dodecahedron, torus knot) reacting in real time to mouse pointer position.
   - Dynamic animated role rotator:
     - *MERN Stack Developer*
     - *React Developer*
     - *Node.js Developer*
     - *Mobile App Developer*
     - *UI/UX Enthusiast*
   - Status badge ("Available for Freelance / Projects") with glowing radar ping.
   - Magnetic action buttons ("Explore My Work", "Let's Talk").
3. **About Me**:
   - Holographic developer profile card with glowing border and live code snippet terminal.
   - Animated number counters for Years of Experience, Projects, Tech Mastered, and Satisfaction Rate.
   - One-click CV / Resume download action with celebratory confetti.
4. **Tech Stack & Skills**:
   - Filterable categories: **Frontend**, **Backend**, **Database**, **Mobile Development**, and **Tools**.
   - 3D tilt cards with custom color accents and animated proficiency progress bars.
5. **Featured Projects**:
   - 6 production-grade sample projects:
     1. **NexusStore** - Full-Stack E-Commerce Platform
     2. **FreshCart** - Instant Grocery Shopping Application
     3. **ApexCore** - Admin Dashboard & Management System
     4. **EstateVibe** - Luxury Real Estate Platform
     5. **TaskFlow Pro** - Collaborative Task Management Application
     6. **PulseFit** - Cross-Platform Mobile Fitness App
   - Realistic browser mockups with URL bars, traffic-light window controls, and mobile device badges.
   - Interactive deep-dive modal window for in-depth inspection of features and architecture.
6. **Career Journey / Experience**:
   - Glowing vertical timeline with milestone cards, responsibilities, and achievements.
7. **Services**:
   - 6 service cards covering Full Stack Web, MERN Stack, Mobile Apps, APIs, Dashboards, and UI/UX.
8. **Agile Process**:
   - 6-step roadmap from Requirements and Architecture to Deployment and Monitoring.
9. **Contact Section**:
   - Validated interactive contact form with instant feedback state and confetti.
   - Direct communication channels: Email (with one-click copy), WhatsApp instant chat, LinkedIn, and GitHub.
10. **Sticky Navbar & Footer**:
    - Smooth scroll observation, active link pill indicator, theme toggle switch, mobile navigation drawer, and back-to-top button.

---

## 🛠️ Project Setup & Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```
Optimized assets with code splitting will be created in the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

---

## ⚙️ Centralized Configuration

All personal data, projects, skills, services, journey milestones, and contact information are centralized in:
```
src/data/portfolioData.js
```
Simply edit this file to update all content site-wide without touching individual component files.
