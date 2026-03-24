import React from "react";
import { motion } from "motion/react";
import { Brain, Gamepad2, LineChart, Laptop } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Aprendizaje Adaptativo",
      desc: "El juego se ajusta automáticamente al nivel de cada niño.",
      color: "blue",
    },
    {
      icon: Gamepad2,
      title: "4 Modalidades",
      desc: "Trivias, búsqueda de objetos, juego de cartas y frases.",
      color: "emerald",
    },
    {
      icon: LineChart,
      title: "Progreso",
      desc: "Sistema de estadísticas para monitorear el avance y celebrar los logros alcanzados.",
      color: "orange",
    },
    {
      icon: Laptop,
      title: "Multiplataforma",
      desc: "Funciona en Windows y Linux con requisitos mínimos para máxima accesibilidad.",
      color: "purple",
    },
  ];

  return (
    <section
      id="caracteristicas"
      className="py-24 bg-slate-900/40 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl font-bold">
            Características Educativas
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Metodología innovadora para el aprendizaje divertido diseñada para
            el éxito escolar.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-800/50 p-8 rounded-3xl border border-white/5 card-hover text-center"
            >
              <div
                className={`w-16 h-16 bg-${f.color}-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6`}
              >
                <f.icon className={`text-${f.color}-400 w-8 h-8`} />
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
