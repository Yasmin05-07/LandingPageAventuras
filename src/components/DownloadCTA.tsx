import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  ShieldCheck,
  Cpu,
  HardDrive,
  Gauge,
  Monitor,
} from "lucide-react"; 
import { doc, onSnapshot, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase";

const DownloadCTA = () => {
  const [downloads, setDownloads] = useState<number>(0);
  const statsDocRef = doc(db, "stats", "global");

  useEffect(() => {
    const unsubscribe = onSnapshot(
      statsDocRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setDownloads(Number(data.downloads));
        }
      },
      (error) => console.error("Error:", error),
    );
    return () => unsubscribe();
  }, []);

  const handleDownload = async (platform: string) => {
    const links: Record<string, string> = {
      Windows: "/downloads/AventurasPoliglotas_Win.zip",
      Linux: "/downloads/AventurasPoliglotas.AppImage",
    };

    window.open(links[platform], "_blank");
    try {
      await updateDoc(statsDocRef, { downloads: increment(1) });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section id="download" className="py-24 relative px-4">
      <div className="max-w-7xl mx-auto bg-linear-to-br from-blue-600 to-indigo-900 rounded-[4rem] overflow-hidden shadow-2xl relative border border-white/10">
        <div className="flex flex-col lg:flex-row p-8 sm:p-12 lg:p-16 gap-12 relative z-10">
          <div className="lg:w-5/12 space-y-8 flex flex-col justify-center">
            <div className="space-y-4 text-center lg:text-left">
              <span className="bg-orange-500 text-white font-black text-[10px] px-4 py-2 rounded-full uppercase tracking-widest">
                Ingeniería Informática 2026
              </span>
              <h2 className="font-display text-5xl font-bold text-white leading-tight">
                ¿Listo para la aventura?
              </h2>
              <p className="text-blue-100 text-lg opacity-80">
                Descarga el instalador y comienza a explorar los mundos mientras
                aprendes inglés.
              </p>
            </div>

            <div className="flex flex-col gap-4 max-w-sm mx-auto lg:mx-0">
              <button
                onClick={() => handleDownload("Windows")}
                className="bg-white text-blue-700 hover:bg-blue-50 p-5 rounded-3xl font-bold flex items-center gap-4 transition-all hover:scale-105 shadow-xl group w-full"
              >
                <div className="bg-blue-100 p-3 rounded-2xl group-hover:bg-blue-200 transition-colors">
                  <Laptop className="w-7 h-7" />
                </div>
                <div className="text-left leading-tight">
                  <span className="block text-[10px] opacity-60 font-bold uppercase">
                    Disponible para
                  </span>
                  <span className="text-xl">Windows</span>
                </div>
              </button>

              <button
                onClick={() => handleDownload("Linux")}
                className="bg-slate-900 text-white hover:bg-slate-800 p-5 rounded-3xl font-bold flex items-center gap-4 transition-all hover:scale-105 shadow-xl group border border-white/5 w-full"
              >
                <div className="bg-white/10 p-3 rounded-2xl group-hover:bg-white/20 transition-colors">
                  <Laptop className="w-7 h-7 text-orange-500" />
                </div>
                <div className="text-left leading-tight">
                  <span className="block text-[10px] opacity-60 font-bold uppercase">
                    Disponible para
                  </span>
                  <span className="text-xl">Linux</span>
                </div>
              </button>
            </div>

            <div className="flex items-center gap-8 justify-center lg:justify-start pt-6 border-t border-white/10">
              <div>
                <motion.div
                  key={downloads}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-3xl font-black text-white"
                >
                  +{downloads}
                </motion.div>
                <span className="text-[10px] uppercase text-orange-400 font-black tracking-widest">
                  Descargas
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <div className="text-left leading-none">
                  <span className="block text-white font-bold text-md">
                    100% Seguro
                  </span>
                  <span className="text-[10px] text-blue-200 uppercase">
                    Verificado
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-7/12 space-y-8">
            <div className="relative">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                }}
                className="relative z-20 p-2 bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-sm"
              >
                <img
                  alt="Aventuras Políglotas"
                  className="rounded-[2.5rem] w-full"
                  src="/assets/images/menuPrincipal.png"
                />
              </motion.div>

              <motion.div className="absolute -top-6 -right-6 w-1/2 z-30 p-2 rounded-3xl hidden md:block">
                <img
                  alt="Estadísticas de Yasmin"
                  className="rounded-2xl w-full"
                  src="/assets/images/logo.png"
                />
              </motion.div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <Gauge className="w-5 h-5 text-orange-400" />
                <h3 className="font-bold text-sm uppercase tracking-widest text-blue-200">
                  Requisitos Minimos
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center sm:text-left">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-white/50 block">
                    Espacio
                  </span>
                  <p className="text-white font-bold">500 MB libres</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-white/50 block">
                    Memoria
                  </span>
                  <p className="text-white font-bold">4 GB de RAM</p>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-white/50 block">
                    Gráficos
                  </span>
                  <p className="text-white font-bold">OpenGL 3.0+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTA;
