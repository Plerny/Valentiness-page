import React from 'react';
import { motion } from 'framer-motion';
export function SharkPlushie() {
  return (
    <motion.div
      className="relative w-32 h-32 md:w-40 md:h-40"
      animate={{
        y: [0, -10, 0],
        rotate: [0, 2, -2, 0]
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
      aria-label="A cute dark blue shark plushie holding a heart">

      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-xl">

        {/* Body - Dark Navy */}
        <path
          d="M40 100 C40 60 70 30 120 30 C160 30 180 60 180 100 C180 140 150 170 100 170 C60 170 40 140 40 100 Z"
          fill="#1B2A4A" />

        {/* Tail */}
        <path d="M40 100 L10 70 L25 100 L10 130 Z" fill="#1B2A4A" />
        {/* Top Fin */}
        <path d="M100 30 L110 5 L130 35 Z" fill="#1B2A4A" />
        {/* Side Fin */}
        <path d="M130 110 L160 130 L130 140 Z" fill="#1B2A4A" />
        {/* Belly - Lighter Blue/White */}
        <path
          d="M50 110 C50 110 80 160 120 160 C150 160 170 130 170 130"
          fill="#E0F2F7"
          opacity="0.9" />

        {/* Eyes */}
        <circle cx="140" cy="75" r="4" fill="black" />
        <circle cx="142" cy="73" r="1.5" fill="white" /> {/* Sparkle */}
        {/* Blush */}
        <circle cx="130" cy="85" r="5" fill="#FFB6C1" opacity="0.6" />
        {/* Mouth */}
        <path
          d="M135 90 Q145 95 150 90"
          stroke="black"
          strokeWidth="2"
          strokeLinecap="round" />

        {/* Gills */}
        <path
          d="M110 80 L110 95"
          stroke="#2A3F6B"
          strokeWidth="2"
          strokeLinecap="round" />

        <path
          d="M105 82 L105 93"
          stroke="#2A3F6B"
          strokeWidth="2"
          strokeLinecap="round" />

        <path
          d="M100 84 L100 91"
          stroke="#2A3F6B"
          strokeWidth="2"
          strokeLinecap="round" />

        {/* Holding a Heart */}
        <g transform="translate(100, 110) rotate(-10)">
          <path
            d="M15 5 C15 0 10 0 7.5 2.5 C5 0 0 0 0 5 C0 9 7.5 14 7.5 14 C7.5 14 15 9 15 5 Z"
            fill="#D42A4A"
            stroke="#8B0000"
            strokeWidth="1" />

        </g>
      </svg>
    </motion.div>);

}