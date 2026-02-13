import React from 'react';
import { motion } from 'framer-motion';
import { FloatingPetals } from './FloatingPetals';
import { LoveEnvelope } from './LoveEnvelope';
import { SharkPlushie } from './SharkPlushie';
import { Heart, BookOpen, Flower, Star } from 'lucide-react';
export function ValentinePage() {
  const envelopes = [
  {
    title: 'Things I Love About You',
    icon: <Heart className="fill-current" />,
    messages: [
    'How you make me feel like i can share anything with you',
    'How whenever my hands are cold you always warm them up',
    'The way you spitball your thoughts so you dont forget. Its the cutest thing ever',
    'Your creativity and talent. im always in awe of you, you always find a workaround to something and everything you make turns out amazingly',
    'Your laugh always makes me smile. I love seeing you happy and your joy makes me happy.']
  },
  {
    title: 'Our Story',
    icon: <BookOpen />,
    messages: [
      'Our first time playing together, i couldnt stop smiling, everything between us was perfect',
      'When we were working on your book, I loved every second of it, just talking to you cheered me up so much',
      'Our first kiss at our spot had me tweaking out i was so nervous trying to play it off when in reality i was cheesing so bad, and every kiss since then has had the same hold on me',
      'The day i finally asked you to be my girlfriend, i was so nervous but you said yes and it was the best day of my life. And its the best decision ive ever made',
    ]
  },
  {
    title: 'Sweet Nothings',
    icon: <Flower />,
    messages: [
    'I look for you in every room and every crowd and the sight of you never fails to put a smile on my face',
    "You are and will always be the best thing to ever happen to me, sometimes i dont believe that youre really mine. But im so so grateful for you",
    'My heart is and always will be yours, i couldnt feel this way for another, im constantly overflowing with love and adoration for you and thats never changing even in 131313 years']

  },
  {
    title: 'Dreams We Share',
    icon: <Star className="fill-current" />,
    messages: [
    'Going on a crap-ton of dates together, and trying everything new things together and just showering each other in love and care',
    'Watching shows and movies together and having our own little book club and just being silly together.',
    'Sharing an apartment a room and a bed, and waking up next to each other everyday. The sight of you each morning is one i dont think i would ever get tired of',
    'Growing old together, and just being there for each other through everything, and loving each other unconditionally for the rest of our lives.']
  }];

  return (
    // Updated background gradient to include navy hints
    <div className="min-h-screen w-full relative bg-gradient-to-b from-[#1B2A4A] via-[#4A0E1B] to-[#2D0A12] text-[#FFF8F0] overflow-x-hidden">
      {/* Ambient Background */}
      <FloatingPetals />

      {/* Ambient Blue Glow Orbs */}
      <div className="fixed top-20 left-10 w-96 h-96 bg-[#2A3F6B] rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="fixed bottom-20 right-10 w-80 h-80 bg-[#3D5A8C] rounded-full blur-[100px] opacity-15 pointer-events-none" />

      {/* Content Container */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 py-16 md:py-24 flex flex-col items-center">
        {/* Header Section */}
        <motion.header
          initial={{
            opacity: 0,
            y: -30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.2
          }}
          className="text-center mb-16 md:mb-24 relative">

          {/* Shark Plushie Decoration */}
          <div className="absolute -top-24 -right-12 md:-right-24 md:-top-20 z-20">
            <SharkPlushie />
          </div>

          <div className="text-[#D4A843] text-4xl mb-4 animate-pulse">✦</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight gold-shimmer pb-2">
            Happy Valentine's Day
          </h1>
          <p className="text-xl md:text-2xl text-[#F0D78C] font-serif italic opacity-90 max-w-2xl mx-auto">
            From my heart to yours.
          </p>
        </motion.header>

        {/* Envelopes Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
          {envelopes.map((env, idx) =>
          <motion.div
            key={env.title}
            initial={{
              opacity: 0,
              y: 50
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.5 + idx * 0.2
            }}>

              <LoveEnvelope
              title={env.title}
              icon={env.icon}
              messages={env.messages} />

            </motion.div>
          )}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 1,
            delay: 2
          }}
          className="mt-24 text-center">

          <div className="text-[#D4A843] text-2xl mb-4">❦</div>
          <p className="text-[#F8C8D4] font-serif italic text-lg">
            Forever yours, Liam.
            I love you Dhruti
          </p>
        </motion.footer>
      </main>
    </div>);

}