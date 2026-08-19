import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, Book, Calculator, TestTube, Globe, Languages, Menu, X, Check, XCircle, Clock, Trophy, Map, Brain, Award, PlayCircle, FileText, Download, ExternalLink, Video, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'subjects', 'exam-tips', 'mistakes', 'timetable'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'होम', id: 'home' },
    { name: 'Subjects', id: 'subjects' },
    { name: 'Exam Tips', id: 'exam-tips' },
    { name: 'गलतियाँ', id: 'mistakes' },
    { name: 'Time Table', id: 'timetable' },
  ];

  return (
    <>
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent py-2'}`}>
      <div className="h-1.5 w-full bg-gradient-to-r from-[#FF671F] via-white to-[#046A38]"></div>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center ${scrolled ? 'py-3' : 'py-5'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              <img src="/bseb-logo.png" alt="BSEB Logo" className="w-full h-full object-cover" />
            </div>
            <div className={`font-heading font-bold text-xl sm:text-2xl tracking-wide flex items-center flex-wrap gap-x-2 ${scrolled ? 'text-primary' : 'text-white'}`}>
              <span>Bihar Topper Guide</span> 
              <span className="inline-block text-xl sm:text-2xl">🏆</span>
            </div>
          </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`font-semibold transition-colors hover:text-accent ${
                activeSection === link.id 
                  ? 'text-accent' 
                  : scrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-primary' : 'text-white'}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium ${activeSection === link.id ? 'text-accent' : 'text-gray-800'}`}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
};

const FloatingParticles = () => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const newParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: Math.random() * 100,
      bottom: Math.random() * 100,
      opacity: Math.random() * 0.6 + 0.2,
      color: ['rgba(255,255,255,0.7)', 'rgba(255,111,0,0.7)', 'rgba(180,100,255,0.7)'][Math.floor(Math.random() * 3)],
      duration: Math.random() * 12 + 8,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  return (
    <>
      {particles.map(p => (
        <div 
          key={p.id}
          className="absolute rounded-full pointer-events-none z-[1]"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            bottom: `${p.bottom}%`,
            opacity: p.opacity,
            background: p.color,
            animation: `floatUp ${p.duration}s linear ${p.delay}s infinite`
          }}
        />
      ))}
    </>
  );
};

const GoldenEarthGlobe = () => {
  return (
    <div className="golden-globe-container">
      {/* Golden Aura / Energy Particles */}
      <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center">
        
        {/* Soft Golden Grounding Light directly onto the palm */}
        <div className="absolute -bottom-3 w-16 h-5 bg-[radial-gradient(ellipse_at_center,rgba(255,215,0,0.7)_0%,transparent_70%)] blur-sm pointer-events-none"></div>

        {/* Outer Golden Gyroscope / Orbital Ring 1 */}
        <svg className="absolute inset-0 w-full h-full globe-spin-fast pointer-events-none" viewBox="0 0 140 140">
          <ellipse cx="70" cy="70" rx="64" ry="22" fill="none" stroke="url(#goldRingGrad1)" strokeWidth="2" transform="rotate(-25 70 70)" strokeDasharray="6 3" />
          <circle cx="128" cy="55" r="3" fill="#FFE259" className="animate-pulse" />
          <defs>
            <linearGradient id="goldRingGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE259" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#FFA751" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFD700" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>

        {/* Outer Golden Orbital Ring 2 (Tilted in reverse) */}
        <svg className="absolute inset-0 w-full h-full globe-spin-reverse pointer-events-none" viewBox="0 0 140 140">
          <ellipse cx="70" cy="70" rx="60" ry="18" fill="none" stroke="url(#goldRingGrad2)" strokeWidth="1.5" transform="rotate(35 70 70)" />
          <circle cx="18" cy="85" r="2.5" fill="#FFF" />
          <defs>
            <linearGradient id="goldRingGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD700" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF8C00" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        {/* The Golden Rotating Earth Core Sphere (Tilted on 23.5° Earth Axis) */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-0.5 bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 shadow-[0_0_35px_rgba(255,190,0,0.9),inset_0_0_15px_rgba(255,255,255,0.7)] overflow-hidden flex items-center justify-center golden-globe-glow earth-axis-tilt">
          
          {/* Internal Golden Earth Radial Atmosphere */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFF8DB_0%,#FFD700_40%,#D97706_75%,#78350F_100%)] opacity-95 pointer-events-none"></div>

          {/* Continuous 3D Axial Earth Map Rotation (Seamless Horizontal Loop) */}
          <div className="absolute inset-0 w-full h-full overflow-hidden rounded-full pointer-events-none flex items-center">
            <svg className="w-[200%] h-full shrink-0 earth-map-spin" viewBox="0 0 200 100" preserveAspectRatio="none">
              <defs>
                {/* Pattern of Continents (Block 1 & Block 2 for infinite seamless loop) */}
                <g id="worldContinents">
                  {/* North & South America */}
                  <path d="M12,20 Q18,15 25,22 Q30,30 22,38 Q18,48 24,58 Q28,72 20,80 Q14,75 12,60 Q10,35 12,20 Z" fill="rgba(255,255,255,0.6)" />
                  {/* Europe & Africa */}
                  <path d="M42,18 Q50,14 55,24 Q48,32 54,42 Q58,58 48,76 Q38,70 40,50 Q36,32 42,18 Z" fill="rgba(255,255,255,0.65)" />
                  {/* Asia & India */}
                  <path d="M60,18 Q78,14 88,28 Q85,42 75,48 Q70,58 64,52 Q62,35 60,18 Z" fill="rgba(255,255,255,0.6)" />
                  {/* Australia */}
                  <path d="M78,65 Q88,62 86,76 Q78,82 76,72 Z" fill="rgba(255,255,255,0.55)" />
                  {/* Latitude Lines */}
                  <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" strokeDasharray="3 2" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
                  <line x1="0" y1="75" x2="100" y2="75" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" strokeDasharray="3 2" />
                  {/* Longitude Curved Lines */}
                  <ellipse cx="25" cy="50" rx="12" ry="46" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
                  <ellipse cx="50" cy="50" rx="12" ry="46" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
                  <ellipse cx="75" cy="50" rx="12" ry="46" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
                </g>
              </defs>
              
              {/* Copy 1 */}
              <use href="#worldContinents" x="0" y="0" />
              {/* Copy 2 (Seamless loop partner) */}
              <use href="#worldContinents" x="100" y="0" />
            </svg>
          </div>

          {/* 3D Sphere Specular Highlight & Curvature Shading */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.6)_0%,transparent_50%,rgba(120,53,15,0.6)_100%)] pointer-events-none"></div>
          <div className="absolute top-1 left-2 w-7 h-7 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9)_0%,transparent_80%)] pointer-events-none"></div>
        </div>

        {/* Floating Golden Sparkles right above palm */}
        <span className="absolute -top-1 right-1 text-xs animate-bounce" style={{ animationDuration: '2s' }}>✨</span>
        <span className="absolute bottom-1 -left-1 text-xs animate-pulse">⭐</span>
      </div>
    </div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative flex flex-col lg:flex-row min-h-screen items-center justify-center overflow-hidden bg-[#0a0a2e] pt-24 lg:pt-32 pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8">
      
      {/* LAYER 1 - Circular Rings Top-Left */}
      <svg className="absolute -top-48 -left-48 w-[800px] h-[800px] animate-spin-slow-reverse z-0 pointer-events-none opacity-[0.03] lg:opacity-50" viewBox="0 0 800 800">
        <circle cx="400" cy="400" r="100" fill="none" stroke="rgba(255,111,0,0.08)" strokeWidth="1"/>
        <circle cx="400" cy="400" r="220" fill="none" stroke="rgba(255,111,0,0.08)" strokeWidth="1"/>
        <circle cx="400" cy="400" r="360" fill="none" stroke="rgba(255,111,0,0.08)" strokeWidth="1"/>
      </svg>
      
      {/* Background Gradients and Layers */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,103,31,0.15)_0%,transparent_70%)] top-[-20%] right-[-10%] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(4,106,56,0.15)_0%,transparent_70%)] bottom-[-10%] left-[-10%] animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }}></div>
      </div>
      
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px', transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)' }}></div>
      
      <div className="absolute bottom-[-10%] right-[-5%] w-[850px] h-[850px] z-0 pointer-events-none opacity-[0.03] lg:opacity-50" style={{ animation: 'spin 40s linear infinite' }}>
        {[150, 280, 420, 560, 700, 850].map((r, i) => (
          <div key={i} className="absolute top-1/2 left-1/2 rounded-full border border-[rgba(255,255,255,0.06)]" style={{ width: r, height: r, transform: 'translate(-50%, -50%)' }}></div>
        ))}
      </div>
      
      <div className="absolute left-0 w-full h-[2px] animate-scan z-[1] pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,111,0,0.4) 30%, rgba(255,255,255,0.6) 50%, rgba(255,111,0,0.4) 70%, transparent 100%)' }}></div>
      
      {/* Reduced particles on mobile */}
      <div className="hidden lg:block"><FloatingParticles /></div>
      
      {/* Main Content Container: 2-Column Mirrored Grid on Desktop */}
      <div className="max-w-7xl mx-auto relative z-10 w-full flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 xl:gap-12 items-center">
        
        {/* LEFT COLUMN: TEXT CONTENT (Desktop: 6 cols, Order 1 on Desktop, Order 2 on Mobile) */}
        <div className="order-2 lg:order-1 lg:col-span-6 w-full text-center lg:text-left z-20 flex flex-col items-center lg:items-start p-0 m-0">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-extrabold text-white mb-4 font-heading leading-[1.12] drop-shadow-2xl mt-0"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A29] via-white to-[#10B981] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              Bihar Board
            </span>
            <br />
            <span className="text-accent drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              Top 10 में आओ
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg lg:text-xl text-gray-100 mb-8 max-w-xl font-medium leading-relaxed drop-shadow-md"
          >
            BSEB Class 10th — Complete Topper Guide | हिंदी माध्यम
          </motion.p>

          {/* Stats Boxes (Consistent horizontal 3-column grid with subtle border glow) */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 w-full max-w-xl">
            {[
              { label: 'Students compete', value: '13.7L+' },
              { label: '2024 Topper', value: '489/500' },
              { label: 'Prize for Rank 1', value: '₹1 Lakh' }
            ].map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                className="bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 hover:border-accent/50 rounded-2xl p-3.5 sm:p-4 text-center transform transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_25px_rgba(0,0,0,0.45)] backdrop-blur-md"
              >
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-accent mb-1 drop-shadow-sm">{stat.value}</div>
                <div className="text-xs lg:text-sm text-gray-200 leading-tight font-semibold tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Buttons with premium glow and hover depth */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap sm:flex-nowrap justify-center lg:justify-start gap-4 w-full max-w-xl"
          >
            <a 
              href="#subjects" 
              className="flex-1 sm:flex-initial px-8 py-3.5 bg-gradient-to-r from-[#FF671F] to-[#FF7A29] hover:from-orange-500 hover:to-orange-600 text-white font-bold rounded-full transition-all hover:-translate-y-1 shadow-[0_10px_25px_-5px_rgba(255,103,31,0.6)] hover:shadow-[0_0_30px_rgba(255,103,31,0.6)] text-center text-sm sm:text-base lg:text-lg flex items-center justify-center gap-2"
            >
              Guide पढ़ें →
            </a>
            <a 
              href="#timetable" 
              className="flex-1 sm:flex-initial px-8 py-3.5 bg-gradient-to-r from-[#046A38] to-[#058c49] hover:from-green-700 hover:to-green-800 text-white font-bold rounded-full transition-all hover:-translate-y-1 shadow-[0_10px_25px_-5px_rgba(4,106,56,0.6)] hover:shadow-[0_0_30px_rgba(4,106,56,0.6)] text-center text-sm sm:text-base lg:text-lg flex items-center justify-center gap-2"
            >
              Time Table देखें
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: PROPORTIONATE CHARACTER IMAGE (Desktop: 6 cols, Order 2 on Desktop, Order 1 on Mobile) */}
        <div className="order-1 lg:order-2 lg:col-span-6 flex justify-center items-center lg:-mt-14 xl:-mt-18 h-[380px] sm:h-[500px] lg:h-[720px] xl:h-[780px] w-full mb-6 lg:mb-0 relative pr-0 sm:pr-4 lg:pr-8 xl:pr-12">
          
          {/* Bright, vibrant ambient blue/violet glow behind the character */}
          <div className="absolute w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.32)_0%,rgba(168,85,247,0.18)_45%,transparent_70%)] pointer-events-none -z-10 rounded-full blur-2xl"></div>

          <div className="hero-character-wrapper w-full flex justify-center items-center h-full">
            <img 
              src="/hero-character.png" 
              alt="Bihar Topper Guide" 
              className="hero-character-img"
            />
            
            {/* Glowing Golden Rotating Earth Globe on the Open Palm */}
            <GoldenEarthGlobe />

            {/* Floating Elements around Character */}
            <span className="float-el float-1">📚</span>
            <span className="float-el float-2">✏️</span>
            <span className="float-el float-3">⭐</span>
          </div>
        </div>

      </div>
    </section>
  );
};

const AlertBanner = () => (
  <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-600 text-white text-center py-4 px-4 font-bold shadow-lg flex items-center justify-center gap-2 relative z-20 text-sm sm:text-base border-y border-orange-400/30">
    <Award size={22} className="animate-bounce" />
    <span>Top 10 में आने के लिए 480+ Marks (96%+) चाहिए — हर Subject Equally Important है! 🎯</span>
  </div>
);

const ResourceModal = ({ isOpen, onClose, type, subjectTitle, color, items }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
        style={{ zIndex: 999999 }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[82vh] overflow-hidden flex flex-col border-t-8 my-auto relative"
          style={{ borderColor: color, zIndex: 1000000 }}
        >
          {/* Modal Header */}
          <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/80">
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center text-white shadow-md shrink-0"
                style={{ backgroundColor: color }}
              >
                {type === 'video' ? <Video size={22} /> : <FileText size={22} />}
              </div>
              <div>
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-block mb-1" style={{ backgroundColor: `${color}15`, color }}>
                  {type === 'video' ? '🎥 Video Lectures' : '📄 Topper Notes & PDFs'}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">{subjectTitle}</h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Content / List */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-3 sm:space-y-4 flex-1">
            <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">
              {type === 'video' 
                ? 'BSEB Class 10th के लिए Best Curated One-Shot Video Lectures:' 
                : 'BSEB Class 10th Topper Handwritten Notes & Formula Sheets:'}
            </p>

            {items && items.map((item, idx) => (
              <div 
                key={idx} 
                className="p-3.5 sm:p-4 rounded-2xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gray-100 group-hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold text-xs shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    <span className="inline-block mt-1 text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                      {item.badge}
                    </span>
                  </div>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white flex items-center justify-center gap-1.5 shadow-sm transition-all hover:scale-105 shrink-0"
                  style={{ backgroundColor: color }}
                >
                  {type === 'video' ? (
                    <>
                      <PlayCircle size={15} />
                      <span>Watch Lecture</span>
                    </>
                  ) : (
                    <>
                      <Download size={15} />
                      <span>Download PDF</span>
                    </>
                  )}
                  <ExternalLink size={12} className="opacity-80" />
                </a>
              </div>
            ))}
          </div>

          {/* Modal Footer */}
          <div className="p-3.5 sm:p-4 border-t border-gray-100 bg-gray-50 text-center flex items-center justify-between px-4 sm:px-6">
            <span className="text-xs text-gray-500 font-medium">BSEB 2026 Topper Study Material 🎯</span>
            <button
              onClick={onClose}
              className="text-xs font-bold text-gray-600 hover:text-gray-900 cursor-pointer"
            >
              बंद करें ✖
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

const SubjectCard = ({ icon: Icon, title, subtitle, color, content, videoData, notesData, onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      layout
      className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border-t-4 relative overflow-hidden group`}
      style={{ borderColor: color }}
    >
      <motion.div layout className="flex items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-3.5">
          <div className="p-3 rounded-xl shrink-0 transition-transform group-hover:scale-110" style={{ backgroundColor: `${color}15`, color: color }}>
            <Icon size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-xs text-gray-500 font-medium">{subtitle}</p>
          </div>
        </div>
      </motion.div>

      {/* 3 ACTION BUTTONS: Strategy, Video Lecture, Notes */}
      <motion.div layout className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t border-gray-100">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
          style={{ 
            backgroundColor: isOpen ? '#f3f4f6' : color, 
            color: isOpen ? '#374151' : '#ffffff',
          }}
        >
          {isOpen ? 'Strategy बंद करें ✖' : 'Strategy देखें 👇'}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenModal('video', title, color, videoData)}
            className="text-xs font-bold px-2.5 sm:px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 transition-all flex items-center gap-1 shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
          >
            <PlayCircle size={14} />
            <span>Video Lecture</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('notes', title, color, notesData)}
            className="text-xs font-bold px-2.5 sm:px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-200 transition-all flex items-center gap-1 shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
          >
            <FileText size={14} />
            <span>Notes</span>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-5">
              {content.map((item, idx) => (
                <div key={idx} className="text-gray-700 bg-gray-50/60 p-4 rounded-xl border border-gray-100">
                  <p className="font-bold text-gray-900 text-sm mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
                    {item.strategy}
                  </p>
                  {item.example && (
                    <div className="mt-2 bg-white p-3.5 rounded-lg border-l-4 text-xs sm:text-sm whitespace-pre-line font-medium text-gray-800 leading-relaxed shadow-sm" style={{ borderLeftColor: color }}>
                      {item.example}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Subjects = () => {
  const [modalState, setModalState] = useState({
    isOpen: false,
    type: 'video',
    subjectTitle: '',
    color: '#d32f2f',
    items: [],
  });

  const handleOpenModal = (type, subjectTitle, color, items) => {
    setModalState({
      isOpen: true,
      type,
      subjectTitle,
      color,
      items: items || [],
    });
  };

  const handleCloseModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  const subjectsData = [
    {
      title: 'हिंदी (Hindi)',
      subtitle: '100 में 100 लाने का Subject',
      icon: BookOpen,
      color: '#d32f2f',
      videoData: [
        { title: 'गोधूलि भाग-2 Complete One-Shot', desc: 'सभी गद्य एवं पद्य पाठों का संपूर्ण भावार्थ एवं व्याख्या', badge: 'Full Marathon ⏱️ 3.5h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+hindi+godhuli+one+shot' },
        { title: 'वर्णिका भाग-2 All 5 Stories Explained', desc: 'दही वाली मंगम्मा, ढाते विश्वास, माँ, नगर, धरती कब तक घूमेगी', badge: 'Story Special ⏱️ 1.5h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+varnika+all+chapters' },
        { title: 'हिंदी व्याकरण (Grammar) 50 Marks Special', desc: 'संधि, समास, उपसर्ग, प्रत्यय, मुहावरे और पर्यायवाची शब्द', badge: '50/50 VVI ⏱️ 2h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+hindi+vyakaran+complete' }
      ],
      notesData: [
        { title: 'गोधूलि भाग-2 Topper Handwritten Notes', desc: 'हर पाठ का संक्षिप्त सारांश, लेखक परिचय एवं महत्वपूर्ण प्रश्न', badge: 'Handwritten PDF 📄', link: 'https://www.google.com/search?q=bseb+class+10+hindi+topper+handwritten+notes+pdf' },
        { title: 'वर्णिका भाग-2 Summary & Question Bank', desc: 'पाँचों कहानियों के मुख्य पात्र और बोर्ड मॉडल उत्तर', badge: 'Chapterwise PDF 📄', link: 'https://www.google.com/search?q=bseb+class+10+varnika+notes+pdf' },
        { title: 'हिंदी व्याकरण Formula & Trick Sheet', desc: 'संधि-समास पहचानने के 10 Golden Tricks और निबंध फॉर्मेट', badge: 'Cheat Sheet 📄', link: 'https://www.google.com/search?q=bseb+class+10+hindi+vyakaran+trick+sheet+pdf' }
      ],
      content: [
        { 
          strategy: 'हर पाठ का भावार्थ खुद की भाषा में लिखो', 
          example: 'BSEB Question: सच्चे लोकतंत्र की स्थापना के लिए लेखक ने किन विशेषताओं को आवश्यक माना है?\n\n[Exam में ऐसे लिखें:]\nउत्तर: सच्चे लोकतंत्र के लिए डॉ. अंबेडकर ने स्वतंत्रता, समानता और भ्रातृत्व (भाईचारा) को आवश्यक माना है। समाज में दूध-पानी की तरह भाईचारा होना चाहिए और समाज इतना गतिशील होना चाहिए कि कोई भी परिवर्तन आसानी से सब तक पहुँच सके।' 
        },
        { 
          strategy: 'व्याकरण रोज़ 20 minutes', 
          example: 'BSEB Hindi exam में 50 objective questions आते हैं।\n"विद्यालय" का संधि-विच्छेद करो।\n❌ गलत: विद्य + आलय\n✅ सही (Exam में): विद्या + आलय (दीर्घ संधि — अ+आ = आ)' 
        },
        { 
          strategy: 'निबंध में structure follow करो', 
          example: 'प्रश्न: "पर्यावरण प्रदूषण" पर निबंध लिखें।\n\n[Exam में यह Structure Follow करें:]\n1. प्रस्तावना (Introduction): पर्यावरण प्रकृति का वह आवरण है...\n2. कारण: औद्योगिक कचरा, वाहनों का धुआँ...\n3. प्रभाव: बीमारियाँ, जलवायु परिवर्तन...\n4. समाधान: पेड़ लगाना, प्लास्टिक बैन...\n5. उपसंहार (Conclusion): पर्यावरण बचाना हमारी ज़िम्मेदारी है।\n(इस structure से 10 में से 9-10 marks पक्के)' 
        }
      ]
    },
    {
      title: 'English',
      subtitle: 'हिंदी Medium का सबसे बड़ा Battleground',
      icon: Languages,
      color: '#1976d2',
      videoData: [
        { title: 'Panorama Part 2 All Chapters Summary', desc: 'The Pace for Living, Me and the Ecology Bit, Gillu etc.', badge: 'All Chapters ⏱️ 3h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+english+panorama+one+shot' },
        { title: 'English Grammar (Tenses, Voice, Narration)', desc: 'Direct-Indirect, Active-Passive & Subject-Verb Agreement', badge: 'Grammar Masterclass ⏱️ 2.5h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+english+grammar+complete' },
        { title: 'Letter, Application & Paragraph Writing', desc: 'Exam में 100% सही फॉर्मेट कैसे लिखें — Full Marks Guide', badge: 'Writing Skills ⏱️ 1h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+english+letter+and+paragraph+writing' }
      ],
      notesData: [
        { title: 'Panorama Part 2 Chapterwise Notes & Word Meaning', desc: 'हिंदी अनुवाद सहित सभी अध्यायों के शॉर्ट और लॉन्ग प्रश्न', badge: 'Handwritten PDF 📄', link: 'https://www.google.com/search?q=bseb+class+10+english+panorama+notes+pdf' },
        { title: 'English Grammar Formula & Rules Cheat Sheet', desc: 'Tenses और Voice के सभी नियम 1 पेज में', badge: 'Formula Sheet 📄', link: 'https://www.google.com/search?q=bseb+class+10+english+grammar+cheat+sheet+pdf' },
        { title: 'Top 20 BSEB Repeated English Questions', desc: 'पिछले 5 सालों के सबसे ज्यादा पूछे गए प्रश्न और मॉडल उत्तर', badge: 'PYQ Bank 📄', link: 'https://www.google.com/search?q=bseb+class+10+english+pyq+solutions+pdf' }
      ],
      content: [
        { 
          strategy: 'Grammar रोज़ practice करो (Tenses पहले)', 
          example: 'Translate to English (BSEB Question):\n"वह किताब पढ़ती है।"\n→ She reads a book. (Simple Present)\n"वह किताब पढ़ रही है।"\n→ She is reading a book. (Present Continuous)' 
        },
        { 
          strategy: 'Letter Writing का format कभी मत भूलो', 
          example: 'Question: Write an application to your Principal for TC.\n\n[Exam Format:]\nTo,\nThe Principal,\n[School Name], [City]\nDate: 20 August, 2026\n\nSubject: Request for Transfer Certificate.\n\nRespected Sir/Madam,\nI am a student of Class 10... [Body] ...\n\nYours obediently,\n[Your Name], Roll No: 15' 
        },
        { 
          strategy: 'Handwriting और Spelling पर ध्यान दो', 
          example: 'Language papers में अच्छी handwriting एक bonus है। रोज़ 1 page English में लिखो — slowly, carefully। Speed बाद में आएगी, पहले accuracy आनी चाहिए।' 
        }
      ]
    },
    {
      title: 'Mathematics',
      subtitle: 'यहाँ एक भी Mark नहीं जाना चाहिए',
      icon: Calculator,
      color: '#2e7d32',
      videoData: [
        { title: 'त्रिकोणमिति (Trigonometry) Full Concept & PYQs', desc: 'सभी सूत्र, सिद्ध करने वाले प्रश्न और ऊँचाई एवं दूरी (Height & Distance)', badge: '20 Marks Special ⏱️ 3h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+math+trigonometry+one+shot' },
        { title: 'द्विघात समीकरण, A.P. & निर्देशांक ज्यामिति', desc: 'Quadratic Equations, Arithmetic Progression & Coordinate Geometry', badge: 'Algebra One-Shot ⏱️ 2.5h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+math+algebra+one+shot' },
        { title: 'प्रमेय (Theorems) & Geometry Construction', desc: 'थेल्स प्रमेय, पाइथागोरस प्रमेय और रचना (Construction 5 Marks)', badge: 'Guaranteed 5 Marks ⏱️ 2h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+math+theorems+and+construction' }
      ],
      notesData: [
        { title: 'Class 10th Math All Formulas Book (PDF)', desc: 'अध्याय 1 से 15 तक के सभी महत्वपूर्ण गणितीय सूत्र', badge: 'Formula Book 📄', link: 'https://www.google.com/search?q=bseb+class+10+math+formula+book+pdf' },
        { title: '5-Year BSEB Math PYQ with Step Marking', desc: 'स्टेप-वाइज हल किए गए 5 साल के बोर्ड पेपर्स', badge: 'Topper Solutions 📄', link: 'https://www.google.com/search?q=bseb+class+10+math+pyq+solutions+pdf' },
        { title: 'Top 100 Objective Questions with Solution Tricks', desc: 'OMR में 50 में से 50 स्कोर करने के लिए स्पेशल प्रश्न बैंक', badge: 'OMR Trick Sheet 📄', link: 'https://www.google.com/search?q=bseb+class+10+math+objective+vvi+pdf' }
      ],
      content: [
        { 
          strategy: 'Objective Section (50 Marks) — Rough Work', 
          example: 'BSEB Question: x² - 5x + 6 = 0 के मूल (roots) ज्ञात करें।\n\n[रफ में ऐसे Solve करें:]\nx² - 2x - 3x + 6 = 0\nx(x - 2) - 3(x - 2) = 0\n(x - 2)(x - 3) = 0\nअतः, x = 2, 3 (सही option OMR पर भरें)' 
        },
        { 
          strategy: 'Subjective में हर step लिखो — Step Marking होती है', 
          example: 'प्रश्न: सिद्ध करें कि √3 एक अपरिमेय संख्या है।\n\n[Exam में ऐसे लिखें:]\nStep 1: माना कि √3 एक परिमेय संख्या है। (√3 = p/q, q≠0)\nStep 2: दोनों तरफ वर्ग करने पर: 3 = p²/q² ➔ p² = 3q²\nStep 3: अतः p², 3 से विभाज्य है, तो p भी 3 से विभाज्य होगा। (p=3k)\nStep 4: मान रखने पर: 9k² = 3q² ➔ q² = 3k²\nStep 5: चूँकि p और q दोनों 3 से विभाज्य हैं, यह विरोधाभास है। अतः √3 अपरिमेय है। (Proved)' 
        },
        { 
          strategy: 'Geometry में Diagram हमेशा बनाओ', 
          example: 'प्रश्न: पाइथागोरस प्रमेय (Pythagoras Theorem) लिखें और सिद्ध करें।\n\n[Exam में:] सबसे पहले Right-angled Triangle (समकोण त्रिभुज) का स्पष्ट चित्र पेंसिल से बनाएँ। बिना चित्र के प्रमेय सिद्ध करने पर आधे मार्क्स कट सकते हैं।' 
        }
      ]
    },
    {
      title: 'Science',
      subtitle: 'Physics, Chemistry, Biology',
      icon: TestTube,
      color: '#7b1fa2',
      videoData: [
        { title: 'Physics: प्रकाश का परावर्तन & विद्युत One-Shot', desc: 'Reflection, Refraction, Electricity & Magnetic Effects', badge: 'Physics Marathon ⏱️ 3h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+physics+complete+one+shot' },
        { title: 'Chemistry: रासायनिक अभिक्रियाएँ, अम्ल-क्षार & धातु', desc: 'Chemical Reactions, Acids Bases & Metals Non-metals', badge: 'Chemistry Special ⏱️ 2.5h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+chemistry+one+shot' },
        { title: 'Biology: जैव प्रक्रम & नियंत्रण समन्वय Diagrams', desc: 'Human Heart, Kidney, Brain & Reproductive System Diagrams', badge: 'Bio Diagrams ⏱️ 2h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+biology+diagrams+and+one+shot' }
      ],
      notesData: [
        { title: 'Science Complete Handwritten Topper Notes (Phy, Chem, Bio)', desc: 'रंग-बिरंगे चित्रों और सरल भाषा में पूरे विज्ञान के नोट्स', badge: 'Handwritten PDF 📄', link: 'https://www.google.com/search?q=bseb+class+10+science+topper+handwritten+notes+pdf' },
        { title: 'All Important Scientific Diagrams Collection', desc: 'मानव हृदय, नेफ्रॉन, पाचन तंत्र, मस्तिष्क आदि के नामांकित चित्र', badge: 'Diagrams PDF 📄', link: 'https://www.google.com/search?q=bseb+class+10+science+important+diagrams+pdf' },
        { title: 'Chemical Equations Balancing & Formulas Sheet', desc: 'सभी महत्वपूर्ण रासायनिक अभिक्रियाएँ और सूत्र संग्रह', badge: 'Chemistry Sheet 📄', link: 'https://www.google.com/search?q=bseb+class+10+chemical+equations+sheet+pdf' }
      ],
      content: [
        { 
          strategy: 'Physics: Formula + Diagram दोनों लिखो', 
          example: 'प्रश्न: ओम का नियम (Ohm\'s Law) लिखें।\n\n[Exam में ऐसे लिखें:]\nनियम: "अचर ताप पर किसी चालक से प्रवाहित होने वाली विद्युत धारा (I) उसके सिरों के बीच के विभवांतर (V) के समानुपाती होती है।"\nसूत्र: V ∝ I ➔ V = I × R (जहाँ R प्रतिरोध है)\n(यहाँ V-I ग्राफ ज़रूर बनाएँ)' 
        },
        { 
          strategy: 'Chemistry: Equations Balance करना सीखो', 
          example: 'प्रश्न: हाइड्रोजन और ऑक्सीजन से जल बनने की अभिक्रिया लिखें।\n\n❌ गलत: H₂ + O₂ → H₂O (Unbalanced)\n✅ सही (Exam में): 2H₂ + O₂ → 2H₂O (Balanced)\n(चेक करें: Left में 4 Hydrogen, Right में 4 Hydrogen)' 
        },
        { 
          strategy: 'Biology: Diagram सबसे ज़रूरी है', 
          example: 'प्रश्न: मानव हृदय (Heart) का चित्र बनाएँ।\n\n[Exam में:] पेंसिल से चित्र बनाएँ। 4 chambers (दायाँ/बायाँ आलिंद, दायाँ/बायाँ निलय) को स्पष्ट रूप से label (नामांकित) करें। Blood flow की दिशा arrow (तीर) से दिखाएँ।' 
        }
      ]
    },
    {
      title: 'Social Science',
      subtitle: 'History, Geo, Pol. Sci, Eco',
      icon: Globe,
      color: '#e65100',
      videoData: [
        { title: 'History: यूरोप में राष्ट्रवाद & भारत में राष्ट्रवाद', desc: 'Nationalism in Europe & India, Press & Culture Complete', badge: 'History One-Shot ⏱️ 3h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+history+one+shot' },
        { title: 'Geography: भारत संसाधन एवं उपयोग + Map Work', desc: 'Resource & Development, Agriculture, Minerals & Map Pointing', badge: 'Geo & Map ⏱️ 2.5h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+geography+and+map+one+shot' },
        { title: 'Pol. Science & Economics Complete Revision', desc: 'लोकतंत्र में सत्ता की साझेदारी, अर्थव्यवस्था एवं साख', badge: 'Civics & Eco ⏱️ 2h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+civics+and+economics+one+shot' }
      ],
      notesData: [
        { title: 'SST Complete 4-in-1 Handwritten Topper Notes', desc: 'इतिहास, भूगोल, नागरिक शास्त्र और अर्थशास्त्र के संपूर्ण नोट्स', badge: 'Full Notes PDF 📄', link: 'https://www.google.com/search?q=bseb+class+10+sst+topper+handwritten+notes+pdf' },
        { title: 'Bihar Board 10th SST Important Dates & Timeline', desc: 'इतिहास की सभी महत्वपूर्ण तिथियाँ और आंदोलन एक सूची में', badge: 'Timeline Sheet 📄', link: 'https://www.google.com/search?q=bseb+class+10+history+dates+timeline+pdf' },
        { title: 'BSEB 10th Map Marking Special Guide (PDF)', desc: 'बोर्ड परीक्षा में पूछे जाने वाले सभी प्रमुख नक्शा प्रश्न', badge: 'Map Guide 📄', link: 'https://www.google.com/search?q=bseb+class+10+sst+map+work+pdf' }
      ],
      content: [
        { 
          strategy: 'History में Chronological Order में लिखो', 
          example: 'प्रश्न: भारतीय राष्ट्रीय आंदोलन के प्रमुख चरण लिखें। (5 Marks)\n\n[Exam में ऐसे लिखें:]\n1. 1920-22 — असहयोग आंदोलन (Non-Cooperation)\n2. 1930-34 — सविनय अवज्ञा आंदोलन (Civil Disobedience)\n3. 1942 — भारत छोड़ो आंदोलन (Quit India)\n(इस तरह Date के साथ लिखने से Examiner इम्प्रेस होता है।)' 
        },
        { 
          strategy: 'Geography में Map Practice रोज़ करो', 
          example: 'BSEB Map Question:\nExam में दिए गए भारत के नक्शे में दर्शाएँ:\n(क) काली मिट्टी का क्षेत्र (महाराष्ट्र/गुजरात मार्क करें)\n(ख) कोई एक लौह-अयस्क खदान (ओडिशा/झारखंड मार्क करें)\n(ग) चाय उत्पादक राज्य (असम मार्क करें)' 
        },
        { 
          strategy: 'Economics में Definitions word-for-word याद करो', 
          example: 'प्रश्न: GDP (सकल घरेलू उत्पाद) किसे कहते हैं?\n\n[Exam में Exact Definition:]\n"किसी देश की सीमा के अंदर एक वित्तीय वर्ष में उत्पादित सभी अंतिम वस्तुओं और सेवाओं का कुल मौद्रिक मूल्य GDP कहलाता है।"' 
        }
      ]
    },
    {
      title: 'Sanskrit',
      subtitle: 'Bonus Marks की Machine',
      icon: Book,
      color: '#00796b',
      videoData: [
        { title: 'पीयूषम् भाग-2 All 14 Chapters Translation', desc: 'मंगलम्, पाटलिपुत्रवैभवम्, आलसकथा, नीतिश्लोकाः आदि का संपूर्ण हिंदी अनुवाद', badge: 'All 14 Chapters ⏱️ 3h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+sanskrit+piyusham+one+shot' },
        { title: 'संस्कृत व्याकरण: कारक, प्रत्यय एवं संधि-विच्छेद', desc: 'संस्कृत व्याकरण के 50 ऑब्जेक्टिव प्रश्न हल करने की ट्रिक्स', badge: 'Grammar Marathon ⏱️ 2h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+sanskrit+vyakaran+complete' },
        { title: 'संस्कृत अनुच्छेद (निबंध) एवं पत्र लेखन Format', desc: 'गंगा नदी, अस्माकं विद्यालय, अनुशासनम् आदि पर निबंध', badge: 'Letter & Essay ⏱️ 1.5h', link: 'https://www.youtube.com/results?search_query=bseb+class+10+sanskrit+patra+and+anuchhed+lekhan' }
      ],
      notesData: [
        { title: 'पीयूषम् भाग-2 संपूर्ण हिंदी अर्थ एवं प्रश्न-उत्तर PDF', desc: 'सभी 14 पाठों के श्लोकार्थ और बोर्ड मॉडल उत्तर', badge: 'Textbook Guide 📄', link: 'https://www.google.com/search?q=bseb+class+10+sanskrit+piyusham+notes+pdf' },
        { title: 'संस्कृत व्याकरण एवं शब्द रूप चार्ट (PDF)', desc: 'बालक, लता, फल, मुनि, अस्मद्, युष्मद् शब्द रूप और धातु रूप चार्ट', badge: 'Grammar Chart 📄', link: 'https://www.google.com/search?q=bseb+class+10+sanskrit+shabd+roop+dhatu+roop+pdf' },
        { title: 'Top 50 Sanskrit Objective VVI Questions', desc: 'बोर्ड परीक्षा के लिए सबसे महत्वपूर्ण 50 वस्तुनिष्ठ प्रश्न', badge: 'Objective Bank 📄', link: 'https://www.google.com/search?q=bseb+class+10+sanskrit+objective+questions+pdf' }
      ],
      content: [
        { 
          strategy: 'Grammar + Shlok दोनों याद करो', 
          example: 'प्रश्न: \'नीतिश्लोकाः\' पाठ के आधार पर \'पंडित\' किसे कहा गया है? (2 Marks)\n\n[Exam में ऐसे लिखें:]\nउत्तर: महात्मा विदुर के अनुसार \'पंडित\' वह है:\n1. जिसके कार्यों में जाड़ा, गर्मी, भय या समृद्धि बाधा न डाले।\n2. जो सभी जीवों के रहस्यों (तत्त्व) को जानने वाला हो।\n(प्रो-टिप: संस्कृत श्लोक "यस्य कृत्यं न विघ्नन्ति..." याद हो तो ज़रूर लिखें।)' 
        },
        { 
          strategy: 'शब्द रूप (विभक्ति) Practice', 
          example: 'प्रश्न: "बालक" शब्द का तृतीया विभक्ति रूप लिखें।\n\n[Exam में:]\nएकवचन: बालकेन\nद्विवचन: बालकाभ्याम्\nबहुवचन: बालकैः' 
        }
      ]
    },
  ];

  return (
    <section id="subjects" className="py-20 bg-gray-50/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-bold text-accent uppercase tracking-wider bg-accent/10 px-4 py-1.5 rounded-full inline-block mb-3">Subject Wise Guide</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">📚 हर Subject की Deep Strategy</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Strategy, Video Lectures और Handwritten Notes — हर Subject की पूरी तैयारी अब एक ही जगह पर!
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {subjectsData.map((subj, idx) => (
            <SubjectCard 
              key={idx} 
              {...subj} 
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>
      </div>

      {/* Interactive Video Lectures & Notes Modal */}
      <ResourceModal 
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        type={modalState.type}
        subjectTitle={modalState.subjectTitle}
        color={modalState.color}
        items={modalState.items}
      />
    </section>
  );
};

const Mistakes = () => (
  <section id="mistakes" className="py-20 bg-gradient-to-b from-red-50/50 to-white relative z-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="text-sm font-bold text-red-600 uppercase tracking-wider bg-red-100 px-4 py-1.5 rounded-full inline-block mb-3">Critical Warnings</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-red-700 mb-4">❌ वो 6 गलतियाँ जो Toppers कभी नहीं करते</h2>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">इन गलतियों से बचो और अपने 30-40 नंबर कटने से बचाओ</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { num: "01", title: "NCERT ignore करके सिर्फ Guides पढ़ना", desc: "NCERT पहले, guide book बाद में — सिर्फ extra practice के लिए। 80%+ questions सीधे NCERT से आते हैं।" },
          { num: "02", title: "Revision Notes नहीं बनाना", desc: "Chapter पढ़ते वक्त 1 page का short note बनाओ। Exam के दिन 5 minutes में पूरा chapter refresh हो जाएगा।" },
          { num: "03", title: "Previous Year Papers न करना", desc: "Last 5 साल के BSEB Question Papers solve करो। इससे question pattern और time limit का अंदाजा लगता है।" },
          { num: "04", title: "सिर्फ पढ़ना, लिखकर Practice न करना", desc: "हर हफ्ते कम से कम एक subject का full answer लिखकर practice करो — Timer लगाकर लिखने की आदत डालो।" },
          { num: "05", title: "English को पूरी तरह Ignore करना", desc: "English में 90+ लाए बिना State Rank 1 का सपना अधूरा रह जाएगा। English को रोज़ 20-30 minutes ज़रूर दो।" },
          { num: "06", title: "Exam से 1 रात पहले नई चीज़ें पढ़ना", desc: "Exam से 1 रात पहले सिर्फ अपने बनाए Notes देखो। रात 8 बजे किताबें बंद करो और शांत दिमाग से 10 बजे सो जाओ।" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-red-100 hover:border-red-300 relative group">
            <div className="text-3xl font-black text-red-100 group-hover:text-red-500/20 transition-colors absolute top-4 right-5">{item.num}</div>
            <h4 className="text-lg font-bold text-red-700 mb-2.5 pr-8 leading-snug">{item.title}</h4>
            <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Timetable = () => (
  <section id="timetable" className="py-20 bg-gray-50/50 relative z-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="text-sm font-bold text-primary uppercase tracking-wider bg-primary/10 px-4 py-1.5 rounded-full inline-block mb-3">Topper Routine</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mb-4">⏰ Daily & Weekly Time Table</h2>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">रोज़ाना सिर्फ 2.5 से 3 घंटे की फोकस्ड पढ़ाई — कोई 10-12 घंटे की ज़रूरत नहीं</p>
      </div>
      
      <div className="mb-14 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl font-bold text-accent mb-6 flex items-center gap-2">
          <Clock size={24} />
          Daily Schedule (2.5 से 3 घंटे)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-gray-50/80 text-gray-700 text-sm">
                <th className="p-4 font-bold border-b border-gray-200">समय (Time)</th>
                <th className="p-4 font-bold border-b border-gray-200">क्या करें (Action)</th>
                <th className="p-4 font-bold border-b border-gray-200">Example / रणनीति</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-100">
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-bold text-primary whitespace-nowrap">🌅 सुबह उठते ही (20 min)</td>
                <td className="p-4 font-medium text-gray-800">कल का पढ़ा हुआ बिना book देखे याद करो</td>
                <td className="p-4 text-gray-600">कल Electricity पढ़ी थी → आज Ohm's Law याद करो</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-bold text-primary whitespace-nowrap">🏫 School के बाद (1 घंटा)</td>
                <td className="p-4 font-medium text-gray-800">School में जो पढ़ाया उसे घर आकर short notes में लिखो</td>
                <td className="p-4 text-gray-600">Teacher ने Triangles पढ़ाया → घर आकर प्रमेय खुद सिद्ध करो</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-bold text-primary whitespace-nowrap">🌆 शाम को (1-1.5 घंटे)</td>
                <td className="p-4 font-medium text-gray-800">एक नया topic पढ़ो + उसके NCERT questions करो</td>
                <td className="p-4 text-gray-600">आज "Acids & Bases" पढ़ो → 5 अभ्यास प्रश्न solve करो</td>
              </tr>
              <tr className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-bold text-primary whitespace-nowrap">🌙 रात सोने से पहले (10 min)</td>
                <td className="p-4 font-medium text-gray-800">आज 5 मुख्य सूत्र या बातें mentally repeat करो</td>
                <td className="p-4 text-gray-600">"HCl strong acid है, pH 1 होता है" — याद करके सोओ</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <h3 className="text-xl sm:text-2xl font-bold text-primary mb-6 flex items-center gap-2">
          <CalendarIcon size={24} className="text-accent" />
          Weekly Subject Rotation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4 text-sm">
          <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-xl text-center"><span className="block font-bold text-blue-900 mb-1">Mon</span>Maths (Quadratic Eq.)</div>
          <div className="p-4 bg-purple-50/70 border border-purple-100 rounded-xl text-center"><span className="block font-bold text-purple-900 mb-1">Tue</span>Science (Electricity)</div>
          <div className="p-4 bg-orange-50/70 border border-orange-100 rounded-xl text-center"><span className="block font-bold text-orange-900 mb-1">Wed</span>SST (Timeline & Map)</div>
          <div className="p-4 bg-red-50/70 border border-red-100 rounded-xl text-center"><span className="block font-bold text-red-900 mb-1">Thu</span>Hindi (व्याकरण + निबंध)</div>
          <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl text-center"><span className="block font-bold text-indigo-900 mb-1">Fri</span>English (Tenses & Letter)</div>
          <div className="p-4 bg-emerald-50/70 border border-emerald-100 rounded-xl text-center"><span className="block font-bold text-emerald-900 mb-1">Sat</span>Weekly Mock Test</div>
          <div className="p-4 bg-amber-50/70 border border-amber-100 rounded-xl text-center"><span className="block font-bold text-amber-900 mb-1">Sun</span>Weak Topic + Rest</div>
        </div>
      </div>
    </div>
  </section>
);

const CalendarIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);

const App = () => {
  return (
    <div className="min-h-screen font-body selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      <AlertBanner />
      
      {/* TRUTH SECTION WITH STAT CARDS */}
      <section className="py-16 bg-white relative z-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-sm font-bold text-accent uppercase tracking-wider bg-accent/10 px-4 py-1.5 rounded-full inline-block mb-3">Ground Reality</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">🔴 सबसे पहले BSEB की सच्चाई जानो</h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              2024 में बिहार बोर्ड 10वीं में <strong>13,79,842 छात्रों</strong> ने परीक्षा दी। Rank 1 पाने वाले <strong>Shivankar Kumar</strong> (Zilla School, Purnia) ने <strong>489 marks (97.80%)</strong> हासिल किए।
            </p>
          </div>

          {/* 4 Interactive Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl border border-blue-100 text-center shadow-sm">
              <div className="text-3xl font-black text-blue-800 mb-1">13.79 Lakh</div>
              <div className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-2">Total Candidates</div>
              <p className="text-xs text-gray-600">प्रतिस्पर्धा बहुत बड़ी है, लेकिन सही रणनीति से Top 10 संभव है।</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white p-6 rounded-2xl border border-orange-100 text-center shadow-sm">
              <div className="text-3xl font-black text-orange-700 mb-1">489 / 500</div>
              <div className="text-xs text-orange-600 font-bold uppercase tracking-wider mb-2">Rank 1 Score (97.8%)</div>
              <p className="text-xs text-gray-600">बिना किसी बड़े कोचिंग संस्थान के सेल्फ स्टडी से हासिल किया।</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-white p-6 rounded-2xl border border-emerald-100 text-center shadow-sm">
              <div className="text-3xl font-black text-emerald-800 mb-1">28 👦 & 23 👧</div>
              <div className="text-xs text-emerald-600 font-bold uppercase tracking-wider mb-2">Top 10 Ratio (51 Students)</div>
              <p className="text-xs text-gray-600">लड़कियाँ और लड़के दोनों बराबर का मुकाबला कर रहे हैं।</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-2xl border border-purple-100 text-center shadow-sm">
              <div className="text-3xl font-black text-purple-800 mb-1">₹1 Lakh Cash</div>
              <div className="text-xs text-purple-600 font-bold uppercase tracking-wider mb-2">+ Laptop & Kindle Prize</div>
              <p className="text-xs text-gray-600">बिहार सरकार की तरफ से Rank 1 Topper को मिलता है सम्मान।</p>
            </div>
          </div>
        </div>
      </section>

      <Subjects />
      
      {/* EXAM PAPER WRITING */}
      <section id="exam-tips" className="py-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-primary uppercase tracking-wider bg-primary/10 px-4 py-1.5 rounded-full inline-block mb-3">Answer Writing Secrets</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary mb-4">✍️ Paper कैसे लिखें — Topper Style</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">पढ़ना 50% है और कॉपी में सुंदर तरीके से प्रस्तुत करना बाकी 50% है</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: Clock, title: 'Time Management (3 घंटे)', desc: '⏱️ 0:00-0:45 → 50 Objective Questions (OMR)\n⏱️ 0:45-2:30 → 5 Marks वाले Long Answers\n⏱️ 2:30-2:50 → 2 Marks वाले Short Answers\n⏱️ 2:50-3:00 → Final Revision & Roll No. Check' },
              { icon: Check, title: 'OMR में कभी Blank मत छोड़ो', desc: 'BSEB में कोई Negative Marking नहीं होती। पहले 2 गलत Options को Eliminate करो, फिर Best Option को भरो। 0 नंबर से बेहतर 1 नंबर का पूरा चांस है।' },
              { icon: Brain, title: 'Long Answer Structure', desc: 'Heading ➔ Main Points (Numbered) ➔ Conclusion। 5 मार्क्स वाले प्रश्नों में यह Structure परीक्षक से 5 में से पूरे 5 मार्क्स दिलाता है।' },
            ].map((tip, idx) => (
              <div key={idx} className="bg-gray-50/80 rounded-2xl p-7 border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center mb-5">
                  <tip.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{tip.title}</h4>
                <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 sm:p-8 rounded-2xl border border-blue-100 max-w-4xl mx-auto shadow-sm">
            <h4 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
              <span>📌</span> Examiners को खुश करने वाले 2 Pro Tips:
            </h4>
            <div className="space-y-3 text-sm sm:text-base text-blue-950">
              <p><strong>1. Underline करो (सोच-समझकर):</strong> सिर्फ महत्वपूर्ण Keywords और Dates को Pencil से Underline करो, पूरी लाइन को नहीं।</p>
              <p><strong>2. Margin और Neatness:</strong> कॉपी के दोनों तरफ 1-1 इंच का मार्जिन छोड़ो। हर Answer पूरा होने के बाद 2 लाइन का स्पष्ट Gap ज़रूर दो।</p>
            </div>
          </div>
        </div>
      </section>

      <Mistakes />
      <Timetable />
      
      {/* YEAR PLAN & CONCLUSION */}
      <section className="py-20 bg-[#0a0a2e] text-white relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,103,31,0.1)_0%,transparent_70%)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="text-sm font-bold text-accent uppercase tracking-wider bg-accent/20 px-4 py-1.5 rounded-full inline-block mb-4">Success Blueprint</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-8 tracking-wide">🏁 THE FINAL TOPPER FORMULA</h2>
          <div className="bg-white/10 p-8 sm:p-10 rounded-3xl backdrop-blur-md border border-white/20 mb-10 text-base sm:text-xl font-mono leading-relaxed shadow-2xl">
            <div className="space-y-2 text-gray-200">
              <p>📖 NCERT को कम से कम 5 बार गहराई से पढ़ो</p>
              <p>✍️ हर Chapter के खुद के 1-Page Notes बनाओ</p>
              <p>📝 पिछले 5 साल के BSEB Question Papers solve करो</p>
              <p>⏳ रोज़ाना लिखकर Practice करो (Speed & Accuracy)</p>
              <p>📑 Exam में Structured Points में Answer लिखो</p>
              <p>😴 7 घंटे की अच्छी नींद और सेहत का ध्यान रखो</p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/20 text-accent font-black text-2xl sm:text-4xl tracking-wider animate-pulse">
              = BSEB Class 10th TOP 10 RANK
            </div>
          </div>
          <p className="text-base sm:text-lg text-gray-300 italic max-w-2xl mx-auto leading-relaxed">
            "Shivankar Kumar (Rank 1, Purnia) — कोई बड़ी कोचिंग नहीं, कोई महंगा रिसोर्स नहीं। जो फर्क पैदा करता है वह सिर्फ एक चीज़ है — <strong>Consistency (लगातार मेहनत)</strong>।"
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-gray-400 py-12 relative z-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src="/bseb-logo.png" alt="BSEB Logo" className="w-8 h-8 rounded-full bg-white p-0.5" />
            <h3 className="text-2xl font-bold text-white font-heading">Bihar Topper Guide 🏆</h3>
          </div>
          <p className="text-sm mb-4">BSEB Class 10th | हिंदी माध्यम | Complete Topper Strategy & Exam Guide</p>
          <div className="flex justify-center gap-6 text-xs text-gray-400 mb-6">
            <a href="#home" className="hover:text-accent transition-colors">होम</a>
            <a href="#subjects" className="hover:text-accent transition-colors">Subjects</a>
            <a href="#exam-tips" className="hover:text-accent transition-colors">Exam Tips</a>
            <a href="#mistakes" className="hover:text-accent transition-colors">गलतियाँ</a>
            <a href="#timetable" className="hover:text-accent transition-colors">Time Table</a>
          </div>
          <p className="text-accent text-sm font-semibold italic">"मेहनत तुम्हारी, मंज़िल तुम्हारी 💪 — Best of Luck For BSEB 2026!"</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
