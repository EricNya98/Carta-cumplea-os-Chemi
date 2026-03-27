/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Heart, 
  Star, 
  Gamepad2, 
  Music, 
  Music2, 
  Volume2, 
  VolumeX, 
  ChevronDown, 
  Terminal, 
  Sparkles,
  Camera,
  Gift,
  Cat
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { IMAGES, REASONS, FALLOUT_STATS } from './constants';

// --- Components ---

const FloatingElement = ({ children, delay = 0, duration = 5 }) => (
  <motion.div
    animate={{
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: "easeInOut"
    }}
  >
    {children}
  </motion.div>
);

const Section = ({ children, className = "" }) => (
  <section className={`min-h-screen flex flex-col items-center justify-center p-6 relative ${className}`}>
    {children}
  </section>
);

export default function App() {
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleStart = () => {
    setStarted(true);
    setIsPlaying(true);
    // Trigger initial confetti with purple/white colors
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#a78bfa', '#ffffff', '#e0b0ff', '#8a2be2']
    });
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    if (showConfetti) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#a78bfa', '#ffffff', '#e0b0ff', '#8a2be2'] });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#a78bfa', '#ffffff', '#e0b0ff', '#8a2be2'] });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [showConfetti]);

  return (
    <div className="selection:bg-neon-purple selection:text-white">
      {/* Cat Animation - Floating Cats */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-neon-purple opacity-20"
            initial={{ 
              x: Math.random() * 100 + "vw", 
              y: "110vh",
              rotate: Math.random() * 360
            }}
            animate={{ 
              y: "-10vh",
              rotate: [0, 360],
              opacity: [0, 0.2, 0]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity,
              delay: Math.random() * 10,
              ease: "linear"
            }}
          >
            <Cat size={Math.random() * 40 + 20} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {!started ? (
          <motion.div
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-warm-bg"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-center space-y-8"
            >
              <div className="relative">
                <motion.h1 
                  className="text-4xl md:text-6xl font-pixel text-neon-purple leading-tight text-glow-purple"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  FELIZ CUMPLEAÑOS<br/>CHEMITA
                </motion.h1>
                <div className="absolute -top-12 -right-12">
                  <FloatingElement delay={0.5}>
                    <img src={IMAGES.SNOOPY_1} alt="Snoopy" className="w-20 h-20" />
                  </FloatingElement>
                </div>
              </div>
              
              <p className="text-xl font-display text-gray-400">
                Hecha con mucho cariño para ti
              </p>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "#a78bfa", color: "#fff" }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="px-8 py-4 bg-transparent border-2 border-neon-purple text-neon-purple font-pixel text-sm rounded-full soft-shadow transition-all text-glow-purple"
              >
                COMENZAR LA SORPRESA
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10"
          >
            {/* Music Control */}
            <button
              onClick={toggleMusic}
              className="fixed top-6 right-6 z-[100] p-3 glass rounded-full text-neon-purple hover:text-white transition-colors"
            >
              {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
            </button>
            <audio
              ref={audioRef}
              src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3" 
              loop
            />

            {/* Section 1: Welcome / Hero */}
            <Section>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6"
              >
                <div className="flex justify-center gap-4 mb-8">
                  <FloatingElement delay={0}><Heart className="text-neon-purple fill-neon-purple" size={32} /></FloatingElement>
                  <FloatingElement delay={0.2}><Star className="text-pastel-yellow fill-pastel-yellow" size={32} /></FloatingElement>
                  <FloatingElement delay={0.4}><Gamepad2 className="text-neon-purple" size={32} /></FloatingElement>
                </div>
                <h2 className="text-5xl md:text-7xl font-display font-bold tracking-tighter text-glow-purple">
                  ¡FELIZ CUMPLEAÑOS <span className="text-neon-purple underline decoration-neon-purple text-glow-purple">CHEMITAAAAA!</span>
                </h2>
                <p className="max-w-2xl mx-auto text-lg text-gray-300 font-light leading-relaxed">
                  Esta es una carta barra página web con cosas especiales que me recuerdan a ti y para celebrar lo increíble que eres.
                </p>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="pt-12"
                >
                  <ChevronDown className="mx-auto text-neon-purple" />
                </motion.div>
              </motion.div>
            </Section>

            {/* Section 2: The Letter */}
            <Section className="bg-gradient-to-b from-transparent to-neon-purple/10">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="max-w-3xl w-full glass p-8 md:p-12 rounded-3xl border-glow-purple relative soft-shadow"
              >
                <div className="absolute -top-6 -left-6">
                  <img src={IMAGES.SNOOPY_2} alt="Snoopy Heart" className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-2 mb-6 text-neon-purple font-pixel text-[10px]">
                  <Terminal size={14} />
                  <span>DECODING_MESSAGE...</span>
                </div>
                <div className="space-y-6 text-lg md:text-xl font-display leading-relaxed text-white">
                  <p>Chemita esta carta es para ti,</p>
                  <p>
                    Eres una persona increíble, te quiero muchísimo. Poder compartir momentos contigo me pone muy feliz.
                  </p>
                  <p>
                    Desde que te conozco mi vida es mas chidaa porque tengo con quien hablar de mis autistadas aunque luego me papeees y me tires mucho hate y me lances tomates y me amenaces de muerte pero yo se que es de broma creo.
                  </p>
                  <p>
                    Eres muy épico Chemita y en tu cumpleaños vengo a recordarte lo chido que eres ya que a veces se te olvida a ti.
                  </p>
                  <p className="text-right font-bold text-neon-purple">— con cariño Eric.</p>
                </div>
              </motion.div>
            </Section>

            {/* Section 3: Photos */}
            <Section>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl w-full">
                <motion.div
                  initial={{ opacity: 0, rotate: -5 }}
                  whileInView={{ opacity: 1, rotate: -2 }}
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  className="bg-white p-4 pb-12 soft-shadow transform transition-all border-8 border-white"
                >
                  <img src={IMAGES.US_1} alt="Nosotros 1" className="w-full aspect-square object-cover transition-all duration-500" />
                  <p className="mt-4 font-display text-warm-text text-center italic">"De mis momentos favoritos"</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, rotate: 5 }}
                  whileInView={{ opacity: 1, rotate: 2 }}
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  className="bg-white p-4 pb-12 soft-shadow transform transition-all border-8 border-white"
                >
                  <img src={IMAGES.US_2} alt="Nosotros 2" className="w-full aspect-square object-cover transition-all duration-500" />
                  <p className="mt-4 font-display text-warm-text text-center italic">"Tú y yo, siendo nosotros"</p>
                </motion.div>
              </div>
              <motion.div 
                className="mt-12 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
              >
                <button className="px-6 py-2 glass rounded-full text-sm font-display hover:bg-neon-purple/20 transition-all text-white">
                  Ver recuerdo especial ✨
                </button>
              </motion.div>
            </Section>

            {/* Section 4: Reasons */}
            <Section className="bg-neon-purple/5 overflow-hidden">
              <h3 className="text-3xl font-pixel text-neon-purple mb-16 text-center text-glow-purple">¿POR QUÉ ERES ESPECIAL?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
                {REASONS.map((reason, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -10, scale: 1.05 }}
                    className="glass p-6 rounded-2xl border border-neon-purple/30 flex flex-col items-center text-center gap-4 soft-shadow"
                  >
                    <div className="p-3 bg-neon-purple/20 rounded-full text-neon-purple">
                      {i % 2 === 0 ? <Sparkles size={24} /> : <Heart size={24} />}
                    </div>
                    <p className="font-display font-medium text-white">{reason}</p>
                  </motion.div>
                ))}
              </div>
            </Section>

            {/* Section 5: The Interests */}
            <Section className="space-y-24">
              {/* Fallout Part - Pip-Boy Style */}
              <div className="max-w-4xl w-full bg-black p-8 border-2 border-pipboy-green rounded-3xl relative overflow-hidden soft-shadow border-glow-pipboy">
                <div className="absolute top-0 left-0 w-full h-1 bg-pipboy-green animate-pulse" />
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-pipboy-green rounded-full flex items-center justify-center text-black font-bold">
                    <Terminal size={24} />
                  </div>
                  <div>
                    <h4 className="text-pipboy-green font-pixel text-lg text-glow-pipboy">VAULT-TEC BIRTHDAY PROTOCOL</h4>
                    <p className="text-pipboy-green font-mono text-xs font-bold">STATUS: PIPBOY_ACTIVE</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    {FALLOUT_STATS.map((stat, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs font-mono text-pipboy-green font-bold">
                          <span>{stat.label}</span>
                          <span>{stat.value}</span>
                        </div>
                        <div className="h-3 bg-pipboy-green/20 rounded-full overflow-hidden border border-pipboy-green/40">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${Math.min(stat.value, 100)}%` }}
                            transition={{ duration: 1, delay: i * 0.1 }}
                            className="h-full bg-pipboy-green"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col items-center justify-center text-center space-y-4 border-l border-pipboy-green/20 pl-8">
                    <p className="text-pipboy-green font-mono text-sm leading-relaxed italic text-glow-pipboy">
                      "Chemita, tus stats de carisma han roto el Pip-Boy. 
                      Eres el habitante más valioso de este yermo."
                    </p>
                    <div className="text-pipboy-green font-pixel text-[10px] animate-bounce">
                      [ PERK UNLOCKED: GAY ]
                    </div>
                  </div>
                </div>
              </div>

              {/* Undertale Part - Full Red Heart */}
              <div className="flex flex-col items-center gap-12">
                <div className="flex gap-4">
                  <img src={IMAGES.UNDERTALE_1} alt="Undertale 1" className="w-32 h-32 pixel-border-warm rounded-lg" />
                  <img src={IMAGES.UNDERTALE_2} alt="Undertale 2" className="w-32 h-32 pixel-border-warm rounded-lg" />
                  <img src={IMAGES.UNDERTALE_3} alt="Undertale 3" className="w-32 h-32 pixel-border-warm rounded-lg" />
                </div>
                <motion.div 
                  className="text-center space-y-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                >
                  <div className="flex justify-center mb-4">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      <Heart className="text-undertale-red fill-undertale-red" size={40} />
                    </motion.div>
                  </div>
                  <p className="font-pixel text-sm text-warm-text leading-loose max-w-xl">
                    "Despite everything, today is a beautiful day to celebrate you."
                  </p>
                  <p className="text-gray-400 font-display italic">
                    Te llenas de determinación al saber cuánto te queremos.
                  </p>
                </motion.div>
              </div>

              {/* Seals Part - Pastelized */}
              <div className="flex flex-col md:flex-row items-center gap-8 glass p-8 rounded-3xl soft-shadow">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative"
                >
                  <img src={IMAGES.SEAL} alt="Foca" className="w-48 h-48 rounded-full object-cover border-4 border-neon-purple soft-shadow" />
                  <div className="absolute -bottom-4 -right-4 bg-neon-purple text-white font-bold px-4 py-2 rounded-full text-xs">
                    APPROVED! 🦭
                  </div>
                </motion.div>
                <div className="space-y-4 text-center md:text-left">
                  <h5 className="text-2xl font-display font-bold text-neon-purple">Sello Oficial de Cumpleaños</h5>
                  <p className="text-gray-400">
                    Las focas del mundo se han reunido para confirmar que eres la mejor persona del universo. 
                    Este mensaje ha sido aprobado por el consejo de focas.
                  </p>
                </div>
              </div>
            </Section>

            {/* Section 6: Final Message */}
            <Section className="bg-gradient-to-t from-neon-purple/20 to-transparent">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                onViewportEnter={() => setShowConfetti(true)}
                className="text-center space-y-12"
              >
                <div className="relative inline-block">
                  <motion.h2 
                    className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white text-glow-purple"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    ¡FELIZ CUMPLE!
                  </motion.h2>
                  <div className="absolute -top-8 -right-8">
                    <Gift className="text-neon-purple animate-bounce" size={48} />
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-3xl font-display font-bold text-neon-purple text-glow-purple">
                    TE QUIERO MUCHO, CHEMITA
                  </p>
                  <p className="text-gray-400 max-w-lg mx-auto">
                    Gracias por existir y por ser tan increíble. 
                    Espero que este año sea el mejor de todos.
                  </p>
                </div>

                <div className="flex justify-center gap-6 pt-8">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="px-8 py-3 glass rounded-full font-display text-sm hover:bg-neon-purple/20 transition-all text-white"
                  >
                    Volver a ver ❤️
                  </motion.button>
                </div>
              </motion.div>
            </Section>

            <footer className="py-12 text-center text-gray-400 font-display text-xs">
              Hecho con amor para Chemita • 2026
            </footer>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
