import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, Menu, X, Download } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-4 right-4 z-50 mx-auto max-w-7xl rounded-2xl md:rounded-full transition-all duration-300 ${scrolled ? "glass-nav py-2" : "bg-transparent py-4"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Globe className="text-white w-6 h-6" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight">
              Aventuras<span className="text-blue-400">Políglotas</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="ml-4 flex items-baseline space-x-6">
              <a
                href="#caracteristicas"
                className="hover:text-blue-400 transition-colors text-sm font-medium"
              >
                Características
              </a>
              <a
                href="#clases"
                className="hover:text-blue-400 transition-colors text-sm font-medium"
              >
                Clases
              </a>
              <a
                href="#mundos"
                className="hover:text-blue-400 transition-colors text-sm font-medium"
              >
                Mundos
              </a>
              <a
                href="#contacto"
                className="hover:text-blue-400 transition-colors text-sm font-medium"
              >
                Contacto
              </a>
              <a
                href="#download"
                className="bg-orange-500 hover:bg-orange-600 px-6 py-2.5 rounded-full font-bold transition-all shadow-lg flex items-center gap-2"
              >
                Descargar <Download className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2"
            >
              {isOpen ? (
                <X className="w-8 h-8" />
              ) : (
                <Menu className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-brand-dark/95 backdrop-blur-md px-4 pt-2 pb-6 border-b border-white/10 rounded-2xl mt-2"
          >
            <a
              href="#caracteristicas"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium border-b border-white/5"
            >
              Características
            </a>
            <a
              href="#mundos"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium border-b border-white/5"
            >
              Mundos
            </a>
            <a
              href="#clases"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium border-b border-white/5"
            >
              Clases
            </a>
            <a
              href="#contacto"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium border-b border-white/5"
            >
              Contacto
            </a>
            <a
              href="#download"
              onClick={() => setIsOpen(false)}
              className="mt-4 block bg-orange-500 text-center px-3 py-4 rounded-xl font-bold"
            >
              Descargar
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
