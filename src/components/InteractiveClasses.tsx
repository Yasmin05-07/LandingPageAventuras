import React from "react";
import { motion } from "motion/react";
import {
  Volume2,
  Palette,
  Car,
  Headphones,
  Mic2,
  BookOpen,
  Layers,
  LockOpen,
  LucideMousePointerClick,
  Speaker,
  CircleQuestionMark,
  WrapTextIcon,
  CarTaxiFront,
  Cat,
  Coins,
  Bed,
  Navigation,
  LucideJapaneseYen,
  Check,
  CheckCheckIcon,
  MonitorSpeakerIcon,
} from "lucide-react";

const InteractiveClasses = () => {
  return (
    <section id="clases" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <h2 className="font-display text-4xl font-bold">
              ¡Clases Interactivas!
            </h2>
            <p className="text-gray-400">
              Aprende vocabulario esencial con 4 módulos diseñados para
              facilitar la retención.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Class Card 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/60 rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-lg relative">
                <Palette className="text-white w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-slate-800">
                  1
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display">
                  Curiosidades
                </h3>
                <p className="text-blue-400 text-sm">
                  Aprende los colores básicos en inglés, el abecedario, los
                  números hasta el 10.
                </p>
              </div>
            </div>

            <div className="relative group cursor-pointer mb-8">
              <img
                alt="Mundo del Color"
                className="w-full h-auto rounded-3xl object-cover shadow-2xl transition-transform group-hover:scale-[1.02]"
                src="/assets/images/claseMundo1.png"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <span className="w-4 h-4 rounded-full bg-red-500 border border-white"></span>
                <span className="w-4 h-4 rounded-full bg-blue-500 border border-white"></span>
                <span className="w-4 h-4 rounded-full bg-yellow-400 border border-white"></span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <Volume2 className="text-orange-400 w-5 h-5" />
                <span className="text-sm">Escucha la pronunciación</span>
              </div>
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <BookOpen className="text-blue-400 w-5 h-5" />
                <span className="text-sm">Lee en voz alta</span>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">
                Vocabulario Clave:
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Red - Rojo", "Blue - Azul", "Green - Verde"].map((v, i) => (
                  <span
                    key={i}
                    className="bg-white/5 px-4 py-2 rounded-xl text-sm border border-white/10"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Class Card 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/60 rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center shadow-lg relative">
                <Car className="text-white w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-slate-800">
                  2
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display">
                  Vida cotidiana
                </h3>
                <p className="text-orange-400 text-sm">
                  Transportes, Vegetales y Prendas
                </p>
              </div>
            </div>

            <div className="relative group cursor-pointer mb-8">
              <img
                alt="Vida Cotidiana"
                className="w-full h-auto rounded-3xl object-cover shadow-2xl transition-transform group-hover:scale-[1.02]"
                src="/assets/images/claseMundo2.png"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <Car className="text-blue-600 w-4 h-4" />
                </div>
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <Palette className="text-orange-600 w-4 h-4" />
                </div>
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <Layers className="text-green-600 w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <CarTaxiFront className="text-purple-400 w-5 h-5" />
                <span className="text-sm">Solo cartas disponibles</span>
              </div>
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <WrapTextIcon className="text-red-400 w-5 h-5" />
                <span className="text-sm">
                  Practica la memorisación y la escritura
                </span>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">
                Áreas que cubriremos:
              </h4>
              <div className="flex flex-wrap gap-3">
                {["TRANSPORTE", "VEGETALES", "PRENDAS"].map((a, i) => (
                  <span
                    key={i}
                    className="bg-orange-500/20 text-orange-400 px-5 py-2 rounded-full text-xs font-bold border border-orange-500/30"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Class Card 3 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/60 rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-purple-300 rounded-full flex items-center justify-center shadow-lg relative">
                <LucideMousePointerClick className="text-white w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-slate-800">
                  1
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display">
                  Reconocimiento
                </h3>
                <p className="text-purple-400 text-sm">Reconoce los objetos.</p>
              </div>
            </div>

            <div className="relative group cursor-pointer mb-8">
              <img
                alt="Mundo del reconocimiento"
                className="w-full h-auto rounded-3xl object-cover shadow-2xl transition-transform group-hover:scale-[1.02]"
                src="/assets/images/claseMundo3.png"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <Cat className="text-blue-600 w-4 h-4" />
                </div>
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <Coins className="text-orange-600 w-4 h-4" />
                </div>
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <Bed className="text-green-600 w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <CircleQuestionMark className="text-orange-400 w-5 h-5" />
                <span className="text-sm">Reconoce los objetos</span>
              </div>
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <Speaker className="text-blue-400 w-5 h-5" />
                <span className="text-sm">Escucha la pronunciacion</span>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">
                Vocabulario Clave:
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Cat - Gato", "Pencil - Lápiz", "Coins - Monedas"].map(
                  (v, i) => (
                    <span
                      key={i}
                      className="bg-purple-500/20 text-purple-400 px-5 py-2 rounded-full text-xs font-bold border border-purple-500/30"
                    >
                      {v}
                    </span>
                  ),
                )}
              </div>
            </div>
          </motion.div>

          {/* Class Card 4*/}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-800/60 rounded-[2.5rem] border border-white/10 overflow-hidden flex flex-col p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-green-400 rounded-full flex items-center justify-center shadow-lg relative">
                <LucideMousePointerClick className="text-white w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-slate-800">
                  1
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display">Modales</h3>
                <p className="text-green-400 text-sm">Aprende frases.</p>
              </div>
            </div>

            <div className="relative group cursor-pointer mb-8">
              <img
                alt="Mundo de Frases"
                className="w-full h-auto rounded-3xl object-cover shadow-2xl transition-transform group-hover:scale-[1.02]"
                src="/assets/images/claseMundo4.png"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <CircleQuestionMark className="text-blue-600 w-4 h-4" />
                </div>
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <Navigation className="text-orange-600 w-4 h-4" />
                </div>
                <div className="bg-white/90 p-2 rounded-full shadow-lg">
                  <LucideJapaneseYen className="text-green-600 w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <CheckCheckIcon className="text-orange-400 w-5 h-5" />
                <span className="text-sm">Completa las frases</span>
              </div>
              <div className="bg-brand-dark/60 p-4 rounded-2xl flex items-center gap-3 border border-white/5">
                <MonitorSpeakerIcon className="text-blue-400 w-5 h-5" />
                <span className="text-sm">Escucha la pronunciacion</span>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-4">
                Vocabulario Clave:
              </h4>
              <div className="flex flex-wrap gap-2">
                {["You are", "He is", "Good Night"].map((v, i) => (
                  <span
                    key={i}
                    className="bg-green-500/20 text-green-400 px-5 py-2 rounded-full text-xs font-bold border border-green-500/30"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveClasses;
