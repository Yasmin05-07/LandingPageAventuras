import React from "react";
import { motion } from "motion/react";
import {
  Trophy,
  LineChart,
  Palette,
  Brain,
  Search,
  Globe,
  Languages,
  Gamepad2,
} from "lucide-react";

const LearningWorlds = () => {
  const worlds = [
    {
      title: "Trivias",
      badge: "3 NIVELES",
      desc: "Preguntas y respuestas rápidas para fortalecer el vocabulario básico.",
      tags: [
        { icon: Trophy, text: "Divertido", color: "orange" },
        { icon: LineChart, text: "Rápido", color: "blue" },
      ],
      img: "/assets/images/Mundo1.png",
    },
    {
      title: "Cartas",
      badge: "MEMORIA",
      desc: "Asociación visual mediante cartas interactivas para una memoria fotográfica.",
      tags: [
        { icon: Palette, text: "Visual", color: "cyan" },
        { icon: Brain, text: "Memoria", color: "purple" },
      ],
      img: "/assets/images/Mundo2.png",
    },
    {
      title: "Búsqueda",
      badge: "EXPLORACIÓN",
      desc: "Encuentra objetos ocultos en escenarios dinámicos mientras aprendes sus nombres.",
      tags: [
        { icon: Search, text: "Detective", color: "emerald" },
        { icon: Globe, text: "Aventura", color: "orange" },
      ],
      img: "/assets/images/Mundo3.png",
    },
    {
      title: "Traducción",
      badge: "LÓGICA",
      desc: "Formación de frases y traducción estructurada para dominar la gramática.",
      tags: [
        { icon: Languages, text: "Idioma", color: "purple" },
        { icon: Gamepad2, text: "Lógica", color: "red" },
      ],
      img: "/assets/images/Mundo4.png",
    },
  ];

  return (
    <section id="mundos" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl font-bold">
            Mundos de Aprendizaje
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Cuatro modalidades de juego diseñadas para desarrollar diferentes
            habilidades cognitivas.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {worlds.map((w, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-800/40 rounded-3xl border border-white/10 overflow-hidden flex flex-col card-hover"
            >
              <img
                alt={w.title}
                className="w-full h-48 object-cover"
                src={w.img}
                referrerPolicy="no-referrer"
              />
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg">{w.title}</h3>
                  <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold px-2 py-1 rounded">
                    {w.badge}
                  </span>
                </div>
                <p className="text-xs text-gray-400">{w.desc}</p>
                <div className="flex gap-4 text-[10px] font-bold text-gray-500">
                  {w.tags.map((t, j) => (
                    <span key={j} className="flex items-center gap-1">
                      <t.icon className={`w-3 h-3 text-${t.color}-400`} />{" "}
                      {t.text}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningWorlds;
