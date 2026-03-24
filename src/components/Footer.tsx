import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, Youtube, FileText, X } from "lucide-react";

const Footer = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedImage]);

  const galleryImages = [
    "/assets/images/admin.png",
    "/assets/images/ayuda.png",
    "/assets/images/claseMundo1.png",
    "/assets/images/claseMundo2.png",
    "/assets/images/claseMundo3.png",
    "/assets/images/claseMundo4.png",
    "/assets/images/estadisticas.png",
    "/assets/images/godot.png",
    "/assets/images/InicioSesion.png",
    "/assets/images/menuPrincipal.png",
    "/assets/images/Mundo1.png",
    "/assets/images/Mundo2.png",
    "/assets/images/Mundo3.png",
    "/assets/images/Mundo4.png",
    "/assets/images/nivelesMundo1.png",
    "/assets/images/nivelesMundo2.png",
    "/assets/images/nivelesMundo3.png",
    "/assets/images/nivelesMundo4.png",
  ];

  return (
    <footer className="bg-slate-900 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-500 p-1.5 rounded-lg">
                <Globe className="text-white w-5 h-5" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                Aventuras<span className="text-blue-400">Políglotas</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Proyecto Socio Tecnológico IV - PNF en Informática. Universidad
              Politécnica Territorial del Estado Aragua "Federico Brito
              Figueroa".
            </p>
            <a
              href="https://youtube.com/@aventuraspoliglotas?si=qAtVaNjqmSqPDR94"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-red-600 transition-all text-white group"
            >
              <Youtube className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </a>
          </div>

          <div className="md:pl-12">
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-blue-400">
              Navegación
            </h4>
            <ul className="grid grid-cols-2 gap-4 text-sm text-gray-500">
              {[
                "Inicio",
                "Características",
                "Clases Divertidas",
                "Mundos del Juego",
                "Descargar",
              ].map((link, i) => (
                <li key={i}>
                  <a
                    href={`#${link.toLowerCase().split(" ")[0]}`}
                    className="hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold mb-2 uppercase text-xs tracking-widest text-blue-400">
              Documentación
            </h4>
            <p className="text-gray-500 text-xs leading-relaxed">
              Descarga el manual de usuario para conocer a fondo las mecánicas
              del juego.
            </p>
            <a
              href="https://drive.google.com/file/d/1mdqPTgOTQNaPGjUCKa4PA8kSZll2hyml/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 w-full py-3 rounded-xl text-center text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20"
            >
              <FileText className="w-4 h-4" /> Ver Manual de Usuario
            </a>
          </div>
        </div>
        <div className="py-8 border-t border-white/5">
          <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-blue-400 text-center">
            Galería del Proyecto
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {galleryImages.map((src, i) => (
              <motion.img
                key={i}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                alt={`Captura ${i + 1}`}
                className="rounded-lg cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all w-20 h-20 md:w-24 md:h-24 object-cover shadow-md"
                src={src}
                onClick={() => setSelectedImage(src)}
              />
            ))}
          </div>
        </div>

        {/* Footer Inferior */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 text-center">
          <p>© 2026 Aventuras Políglotas. UPT Aragua.</p>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 p-3 rounded-full">
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage}
              className="max-w-full max-h-[85vh] rounded-xl border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
