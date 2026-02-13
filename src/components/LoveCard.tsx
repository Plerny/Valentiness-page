import React from 'react';
import { motion } from 'framer-motion';
interface LoveCardProps {
  message: string;
  index: number;
}
export function LoveCard({ message, index }: LoveCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        type: 'spring',
        stiffness: 100
      }}
      whileHover={{
        scale: 1.02,
        // Added a hint of blue to the shadow on hover
        boxShadow: '0 10px 25px -5px rgba(42, 63, 107, 0.2)'
      }}
      className="relative bg-[#FFF8F0] p-6 md:p-8 rounded-sm shadow-lg border border-[#D4A843]/30 group">

      {/* Decorative corners */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#D4A843] opacity-60 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#D4A843] opacity-60 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#D4A843] opacity-60 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#D4A843] opacity-60 group-hover:opacity-100 transition-opacity" />

      {/* Inner border for luxury feel */}
      <div className="absolute inset-3 border border-[#D4A843]/10 pointer-events-none" />

      {/* Very subtle blue tint in background for depth */}
      <div className="absolute inset-0 bg-[#2A3F6B]/[0.02] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center">
        <span className="text-[#D4A843] text-xl mb-3 opacity-80">❦</span>
        <p className="text-xl md:text-2xl text-[#2D0A12] font-serif italic leading-relaxed">
          "{message}"
        </p>
      </div>
    </motion.div>);

}