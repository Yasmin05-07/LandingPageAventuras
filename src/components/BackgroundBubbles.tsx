import React from "react";
import { motion } from "motion/react";

const BackgroundBubbles = () => {
  const bubbles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: Math.random() * 50 + 15,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 6 + 6,
    delay: Math.random() * 10,
    opacity: Math.random() * 0.1 + 0.15,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-[40] overflow-hidden">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          initial={{
            y: "120vh",
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            y: "-20vh",
            opacity: [0, bubble.opacity, bubble.opacity, 0],
            x: [0, Math.random() * 100 - 50, 0],
            scale: [0.5, 1.1, 0.8],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            delay: bubble.delay,
            ease: "linear",
          }}
          style={{
            width: bubble.size,
            height: bubble.size,
            left: bubble.left,
          }}
          className="absolute rounded-full border border-white/30 bg-gradient-to-br from-white/10 to-blue-400/10 shadow-[0_0_15px_rgba(255,255,255,0.1)] backdrop-blur-[1px] mix-blend-screen"
        />
      ))}
    </div>
  );
};

export default BackgroundBubbles;
