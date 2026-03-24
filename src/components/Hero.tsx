import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Youtube, FileText } from "lucide-react";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "¡Aprende Inglés",
      subtitle: "Jugando!",
      desc: "Un videojuego educativo interactivo diseñado especialmente para niños de 9 a 12 años. ¡Explora, juega y domina un nuevo idioma!",
      img: "/assets/images/carrusel1.jpeg",
    },
    {
      title: "Mundos",
      subtitle: "Inexplorados",
      desc: "Descubre escenarios mágicos, resuelve acertijos y colecciona objetos mientras practicas tu vocabulario de forma natural.",
      img: "/assets/images/carrusel2.jpeg",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-screen min-h-175 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[currentSlide].img})` }}
          >
            <div className="absolute inset-0 bg-black/50"></div>
          </div>

          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-2xl space-y-8">
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="font-display text-6xl md:text-8xl font-bold leading-tight text-white"
              >
                {slides[currentSlide].title} <br />
                <span className="text-blue-400">
                  {slides[currentSlide].subtitle}
                </span>
              </motion.h1>
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-300"
              >
                {slides[currentSlide].desc}
              </motion.p>

              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4"
              >
                <a
                  href="https://drive.google.com/file/d/1mdqPTgOTQNaPGjUCKa4PA8kSZll2hyml/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 shadow-xl flex items-center gap-2 text-white"
                >
                  <FileText className="w-5 h-5" /> Ver Manual
                </a>
                <a
                  href="https://youtube.com/@aventuraspoliglotas?si=qAtVaNjqmSqPDR94"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-red-600 border border-white/20 px-8 py-4 rounded-2xl font-bold text-lg transition-all backdrop-blur-sm flex items-center gap-2 text-white"
                >
                  <Youtube className="w-5 h-5" /> Ver YouTube
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicadores inferiores */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2 rounded-full transition-all ${currentSlide === i ? "w-12 bg-blue-500" : "w-2 bg-white/30"}`}
          />
        ))}
      </div>

      {/* Flechas de navegación */}
      <button
        onClick={() =>
          setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
        }
        className="absolute left-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/20 hover:bg-black/40 transition-all z-20 text-white"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/20 hover:bg-black/40 transition-all z-20 text-white"
      >
        <ChevronRight className="w-8 h-8" />
      </button>
    </section>
  );
};

export default Hero;
