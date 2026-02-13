import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { LoveCard } from './LoveCard';
interface LoveEnvelopeProps {
  title: string;
  icon: React.ReactNode;
  messages: string[];
  accentColor?: string; // Optional override for variety
}
export function LoveEnvelope({ title, icon, messages }: LoveEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="w-full max-w-md mx-auto">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full relative group perspective-1000 outline-none focus-visible:ring-2 focus-visible:ring-[#D4A843] rounded-lg"
        aria-expanded={isOpen}
        aria-label={`Open ${title} envelope`}
        whileHover={{
          scale: 1.02
        }}
        whileTap={{
          scale: 0.98
        }}>

        {/* Envelope Container */}
        <div
          className={`
          relative overflow-hidden rounded-lg transition-all duration-500
          ${isOpen ? 'bg-[#4A0E1B] shadow-2xl' : 'bg-[#3A0D15] shadow-xl'}
          border border-[#D4A843]/40
          /* Add subtle blue glow/shadow hint */
          shadow-[0_4px_20px_-5px_rgba(42,63,107,0.3)]
        `}>

          {/* Gold Trim & Texture */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#D4A843]/5 to-transparent pointer-events-none" />
          <div className="absolute inset-0 border-2 border-[#D4A843]/20 m-1 rounded-md pointer-events-none" />

          {/* Subtle Navy Gradient Overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B2A4A]/20 to-transparent pointer-events-none opacity-50" />

          {/* Content Wrapper */}
          <div className="relative z-10 p-8 flex flex-col items-center justify-center min-h-[200px] text-center">
            {/* Icon with glow */}
            <div className="mb-4 text-4xl text-[#D4A843] drop-shadow-[0_0_8px_rgba(212,168,67,0.4)] transition-transform duration-500 group-hover:scale-110">
              {icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl md:text-3xl font-bold text-[#FFF8F0] mb-2 tracking-wide font-serif">
              {title}
            </h3>

            {/* Decorative divider */}
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#D4A843] to-transparent my-3 opacity-60" />

            {/* Hint text */}
            <div className="flex items-center text-[#D4A843]/80 text-sm font-medium tracking-widest uppercase mt-2">
              <span className="mr-2">{isOpen ? 'Close' : 'Open'}</span>
              {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
          </div>

          {/* Shimmer overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4A843]/10 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
        </div>
      </motion.button>

      {/* Revealed Content */}
      <AnimatePresence>
        {isOpen &&
        <motion.div
          initial={{
            height: 0,
            opacity: 0
          }}
          animate={{
            height: 'auto',
            opacity: 1
          }}
          exit={{
            height: 0,
            opacity: 0
          }}
          transition={{
            duration: 0.5,
            ease: 'easeInOut'
          }}
          className="overflow-hidden">

            <div className="pt-6 pb-8 space-y-6 px-2">
              {messages.map((msg, idx) =>
            <LoveCard key={idx} message={msg} index={idx} />
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}