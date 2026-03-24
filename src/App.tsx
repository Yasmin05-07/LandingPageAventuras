import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import InteractiveClasses from './components/InteractiveClasses';
import PronunciationPractice from './components/PronunciationPractice';
import LearningWorlds from './components/LearningWorlds';
import DownloadCTA from './components/DownloadCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundBubbles from './components/BackgroundBubbles';

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30">
      <BackgroundBubbles />
      
      <div className="relative">
        <Navbar />
        <main className="relative">
          <Hero />
          <Features />
          <InteractiveClasses />
          <PronunciationPractice />
          <LearningWorlds />
          <DownloadCTA />
          <Contact />
        </main>
        <Footer />
      </div>

      <button 
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-blue-600 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all z-50 hover:bg-blue-700 hover:scale-110 ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </div>
  );
}
