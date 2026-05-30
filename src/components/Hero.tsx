import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import heroBg from '../assets/hero_bg.jpg';

export const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 }
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat pt-20"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-slate-950/65 dark:bg-slate-950/75 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-center space-y-6 flex flex-col items-center"
        >
          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.15] tracking-tight"
          >
            Join Us Where Learning <br />
            <span className="text-school-gold-400">Meets Excellence</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg lg:text-xl text-slate-200 max-w-2xl font-light leading-relaxed"
          >
            One of the most prominent educational institutions of the world. <br className="hidden sm:inline" />
            In addition to their academic achievements.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-row items-center justify-center gap-4 pt-4"
          >
            <Button
              size="lg"
              className="font-semibold shadow-md glow-gold px-8 py-3 bg-school-gold-500 text-school-navy-950 hover:bg-school-gold-400"
              onClick={() => {
                const el = document.getElementById('contact');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Admissions
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="font-semibold border-white text-white hover:bg-white/10 px-8 py-3 backdrop-blur-sm"
              onClick={() => {
                const el = document.getElementById('why-choose-us');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
