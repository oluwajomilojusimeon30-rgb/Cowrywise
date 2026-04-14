/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  VolumeX, 
  Play, 
  Pause,
  Wallet,
  TrendingDown,
  Zap,
  Rocket,
  Flame,
  Target
} from 'lucide-react';

interface Slide {
  id: number;
  type: 'blue' | 'white' | 'yellow' | 'black';
  title: string;
  subtitle?: string;
  content?: string[];
  icon?: ReactNode;
  accent?: string;
  bgClass?: string;
}

const SLIDES: Slide[] = [
  {
    id: 0,
    type: 'blue',
    title: "BE HONEST... 👀",
    subtitle: "Where did your money go last week?",
    accent: "text-yellow-400",
    bgClass: "bg-[#0052FF]"
  },
  {
    id: 1,
    type: 'black',
    title: "YOU HAD PLANS...",
    subtitle: "But somehow your balance is ₦0.00 😩",
    icon: <Wallet className="w-32 h-32 text-red-500" />,
    bgClass: "bg-black"
  },
  {
    id: 2,
    type: 'white',
    title: "THE CULPRITS: 🕵️‍♂️",
    content: [
      "Random snacks 🍟",
      "Impulse buying 🛍️",
      "\"I deserve it\" vibes 😂"
    ],
    accent: "text-blue-600",
    bgClass: "bg-white"
  },
  {
    id: 3,
    type: 'black',
    title: "YOU'RE BROKE! 💔",
    subtitle: "And it's only the 15th of the month...",
    icon: <TrendingDown className="w-32 h-32 text-red-600" />,
    bgClass: "bg-black"
  },
  {
    id: 4,
    type: 'yellow',
    title: "SOMETHING IS",
    subtitle: "CHANGING. 🔥",
    accent: "text-blue-900",
    bgClass: "bg-[#FFD600]"
  },
  {
    id: 5,
    type: 'blue',
    title: "COWRYWISE EKSU",
    subtitle: "We're here to fix your relationship with money 💸",
    icon: <Zap className="w-24 h-24 text-yellow-400" />,
    bgClass: "bg-[#0052FF]"
  },
  {
    id: 6,
    type: 'black',
    title: "NEW VIBES ONLY:",
    content: [
      "Clearer. 💎",
      "Simpler. ⚡",
      "More Relatable. 🤝"
    ],
    accent: "text-yellow-400",
    bgClass: "bg-black"
  },
  {
    id: 7,
    type: 'yellow',
    title: "WHAT TO EXPECT:",
    content: [
      "Real student convos 🗣️",
      "Relatable content 📱",
      "Money tips that actually work 💡"
    ],
    accent: "text-blue-900",
    bgClass: "bg-[#FFD600]"
  },
  {
    id: 8,
    type: 'blue',
    title: "START WINNING 💰",
    subtitle: "Stop 'starting next week'. Start NOW.",
    icon: <Rocket className="w-32 h-32 text-white animate-bounce" />,
    bgClass: "bg-[#0052FF]"
  }
];

const AUTO_PLAY_DURATION = 3500; // Faster for an ad feel

const Marquee = ({ text }: { text: string }) => (
  <div className="absolute top-0 left-0 w-full overflow-hidden bg-black text-white py-2 z-40 border-b-2 border-white/20">
    <motion.div 
      animate={{ x: [0, -1000] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="flex whitespace-nowrap gap-8 font-black text-xs uppercase tracking-widest"
    >
      {[...Array(10)].map((_, i) => (
        <span key={i} className="flex items-center gap-4">
          {text} <Flame className="w-3 h-3 text-orange-500" />
        </span>
      ))}
    </motion.div>
  </div>
);

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [direction, setDirection] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Auto-play logic
  useEffect(() => {
    if (isAutoPlay) {
      autoPlayTimerRef.current = setInterval(() => {
        nextSlide();
      }, AUTO_PLAY_DURATION);
    } else {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    }
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlay, currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === ' ') {
        e.preventDefault();
        setIsAutoPlay(!isAutoPlay);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAutoPlay]);

  const slide = SLIDES[currentSlide];

  // Animation variants
  const slideVariants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 1.5,
      rotate: direction > 0 ? 10 : -10,
    }),
    center: {
      zIndex: 1,
      y: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      y: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.5,
      rotate: direction < 0 ? -10 : 10,
    })
  };

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center p-4 font-sans overflow-hidden">
      {/* Background Audio - Energetic Upbeat Track */}
      <audio 
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" 
        loop
      />

      {/* Main Ad Container */}
      <div className="relative w-full max-w-[450px] aspect-[9/16] bg-black rounded-[2rem] shadow-[0_0_100px_rgba(0,82,255,0.3)] overflow-hidden border-[8px] border-[#1A1A1A]">
        <Marquee text="COWRYWISE EKSU • SMART MONEY MOVES • NO MORE SAPA" />
        
        {/* Progress Bar */}
        <div className="absolute top-10 left-4 right-4 flex gap-1 z-50">
          {SLIDES.map((_, i) => (
            <div key={i} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
              {i === currentSlide && (
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: AUTO_PLAY_DURATION / 1000, ease: "linear" }}
                  className="h-full bg-white"
                />
              )}
              {i < currentSlide && <div className="h-full w-full bg-white" />}
            </div>
          ))}
        </div>

        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              y: { type: "spring", stiffness: 400, damping: 30 },
              opacity: { duration: 0.2 },
              scale: { duration: 0.4 }
            }}
            className={`absolute inset-0 flex flex-col items-center justify-center p-8 text-center ${slide.bgClass}`}
          >
            {/* Brutalist Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
              <div className="absolute top-0 left-0 w-full h-full border-[40px] border-white/10 scale-150 rotate-12" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-20 bg-white/5 -rotate-45" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-10 w-full">
              {slide.icon && (
                <motion.div 
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", damping: 12, stiffness: 200 }}
                  className="drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                  {slide.icon}
                </motion.div>
              )}

              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 500 }}
              >
                <h1 className={`text-5xl md:text-6xl font-[1000] tracking-tighter leading-[0.9] uppercase italic drop-shadow-2xl ${
                  slide.type === 'white' ? 'text-black' : 'text-white'
                }`}>
                  {slide.title}
                </h1>
              </motion.div>

              {slide.subtitle && (
                <motion.p 
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className={`text-2xl md:text-3xl font-black leading-tight px-4 ${slide.accent || 'text-white'}`}
                >
                  {slide.subtitle}
                </motion.p>
              )}

              {slide.content && (
                <div className="flex flex-col gap-4 w-full">
                  {slide.content.map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ x: -100, opacity: 0, rotate: -5 }}
                      animate={{ x: 0, opacity: 1, rotate: 0 }}
                      transition={{ delay: 0.4 + (i * 0.1), type: "spring" }}
                      className={`p-4 rounded-xl font-black text-xl text-left flex items-center gap-3 shadow-xl ${
                        slide.type === 'yellow' ? 'bg-blue-900 text-white' : 'bg-white text-black'
                      }`}
                    >
                      <Target className="w-6 h-6 flex-shrink-0" />
                      {item}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* CTA Overlay on last slide */}
            {currentSlide === SLIDES.length - 1 && (
              <motion.button
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-yellow-400 text-blue-900 px-10 py-5 rounded-full font-black text-xl shadow-[0_10px_0_rgb(180,150,0)] active:translate-y-2 active:shadow-none transition-all uppercase tracking-tighter"
              >
                JOIN THE TRIBE 🚀
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Tap areas for navigation */}
        <div className="absolute inset-0 flex z-30">
          <div className="flex-1 cursor-pointer" onClick={prevSlide} />
          <div className="flex-1 cursor-pointer" onClick={nextSlide} />
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="mt-10 flex items-center gap-6">
        <button 
          onClick={togglePlay}
          className={`p-5 rounded-full transition-all active:scale-90 ${
            isPlaying ? 'bg-blue-600 text-white shadow-[0_0_30px_rgba(0,82,255,0.5)]' : 'bg-white/10 text-white/50'
          }`}
        >
          {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8" />}
        </button>

        <div className="flex flex-col items-center">
          <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.5em] mb-2">
            AD ANIMATION • COWRYWISE EKSU
          </p>
          <div className="flex gap-2">
            {SLIDES.map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full transition-all ${currentSlide === i ? 'bg-blue-500 scale-150' : 'bg-white/20'}`} 
              />
            ))}
          </div>
        </div>

        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-5 rounded-full bg-white/10 text-white/50 hover:text-white transition-all"
        >
          {isMuted ? <VolumeX className="w-8 h-8" /> : <Volume2 className="w-8 h-8" />}
        </button>
      </div>
      
      <p className="mt-8 text-white/20 text-[10px] font-medium uppercase tracking-widest">
        Tap left/right to navigate • Space to pause
      </p>
    </div>
  );
}
