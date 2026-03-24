import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  RotateCcw,
  LineChart,
  ChevronRight,
  ChevronLeft,
  Volume2,
} from "lucide-react";

const AUDIO_DATA = [
  {
    id: 1,
    title: "Excuse me, please",
    translation: "Disculpe, por favor",
    phonetic: "ɪkˈskjuːz miː pliːz",
    file: "/assets/audio/disculpa.mp3",
  },
  {
    id: 2,
    title: "What's your name?",
    translation: "¿Cuál es tu nombre?",
    phonetic: "wɒts jɔːr neɪm",
    file: "/assets/audio/nombre.mp3",
  },
  {
    id: 3,
    title: "Thank you very much",
    translation: "Muchas gracias",
    phonetic: "θæŋk juː ˈvɛri mʌtʃ",
    file: "/assets/audio/gracias.mp3",
  },
  {
    id: 4,
    title: "Hello, nice to meet you",
    translation: "Hola, un placer conocerte",
    phonetic: "həˈloʊ naɪs tu miːt ju",
    file: "/assets/audio/hola.mp3",
  },
];

const PronunciationPractice = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSlow, setIsSlow] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentAudio = AUDIO_DATA[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      nextAudio();
    }, 30000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const playAudio = (speed = 1.0) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    const audio = new Audio(currentAudio.file);
    audio.playbackRate = speed;
    setIsSlow(speed < 1.0);
    audioRef.current = audio;
    audio.play().catch((e) => console.error("Error al reproducir:", e));
  };

  const nextAudio = () => {
    setCurrentIndex((prev) => (prev + 1) % AUDIO_DATA.length);
    setIsSlow(false);
  };

  const prevAudio = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + AUDIO_DATA.length) % AUDIO_DATA.length,
    );
    setIsSlow(false);
  };

  return (
    <section className="py-24 bg-slate-900/40 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="font-display text-4xl font-bold mb-10 text-white tracking-tight">
          ¡Practica tu Pronunciación!
        </h2>

        <div className="relative group px-2 md:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-800/90 p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1 space-y-8 text-left">
                  {/* Indicador de Audio Activo */}
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ scaleY: [1, 2, 1] }}
                          transition={{
                            repeat: Infinity,
                            duration: 1,
                            delay: i * 0.2,
                          }}
                          className="w-1 h-4 bg-yellow-400 rounded-full"
                        />
                      ))}
                    </div>
                    <span className="text-slate-400 font-mono text-xs font-bold tracking-widest uppercase">
                      Frase {currentIndex + 1} de {AUDIO_DATA.length}
                    </span>
                  </div>

                  {/* Textos */}
                  <div className="space-y-3">
                    <h3 className="text-5xl font-display font-bold text-white tracking-tight leading-tight">
                      "{currentAudio.title}"
                    </h3>
                    <p className="text-slate-400 text-xl font-medium italic">
                      {currentAudio.translation}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-slate-950/40 rounded-2xl border border-white/5 shadow-inner">
                    <Volume2 className="w-5 h-5 text-purple-400" />
                    <span className="text-purple-200 font-mono text-lg tracking-widest">
                      [{currentAudio.phonetic}]
                    </span>
                  </div>
                </div>

                <div className="w-full md:w-64 flex flex-col gap-4">
                  <button
                    onClick={() => playAudio(1.0)}
                    className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 w-full py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-[0_10px_20px_rgba(250,204,21,0.15)] transition-all hover:-translate-y-1 active:scale-95"
                  >
                    <Play className="w-6 h-6 fill-current" /> ESCUCHAR
                  </button>

                  <button
                    onClick={() => playAudio(0.65)}
                    className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 border transition-all active:scale-95 ${
                      isSlow
                        ? "bg-cyan-500 border-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                        : "bg-slate-700/40 border-cyan-500/30 text-cyan-400 hover:bg-slate-700 hover:border-cyan-500"
                    }`}
                  >
                    <LineChart className="w-5 h-5" /> MODO LENTO
                  </button>

                  <button
                    onClick={() => playAudio(1.0)}
                    className="bg-purple-500/10 hover:bg-purple-500/20 w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 border border-purple-400/20 text-purple-300 transition-all hover:border-purple-400/50 active:scale-95"
                  >
                    <RotateCcw className="w-5 h-5" /> REPETIR
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Flechas Laterales */}
          <button
            onClick={prevAudio}
            className="absolute -left-5 top-1/2 -translate-y-1/2 bg-slate-800 p-4 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all hidden xl:block shadow-2xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextAudio}
            className="absolute -r top-1/2 -translate-y-1/2 bg-slate-800 p-4 rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-white/30 transition-all hidden xl:block shadow-2xl"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PronunciationPractice;
