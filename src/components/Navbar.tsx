import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { Button } from './ui/Button';
import logoWhite from '../assets/logo_white.png';
import logoGold from '../assets/logo_gold.png';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Why Choose Us', id: 'why-choose-us' },
    { name: 'About Us', id: 'about-us' },
    { name: 'Programmes', id: 'programmes' },
    { name: 'Admissions', id: 'admissions' },
    { name: 'Contact', id: 'contact' },
  ];

  const activeId = useScrollSpy(navItems.map((item) => item.id), 120);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/40 dark:bg-black/40 backdrop-blur-xl border-b border-white/30 dark:border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.05)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <img
              src={scrolled ? logoGold : logoWhite}
              alt="The School of Excellence"
              className="h-16 md:h-18 w-auto transition-all duration-300"
            />
          </div>

          {/* Desktop Nav Items */}
          <div className={`hidden md:flex items-center space-x-1 lg:space-x-2 p-1.5 rounded-full transition-all duration-300 ${
            scrolled 
              ? 'bg-white/50 dark:bg-black/30 backdrop-blur-md border border-white/50 dark:border-white/10 shadow-sm' 
              : 'bg-transparent border border-transparent'
          }`}>
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-school-navy-950 dark:text-white font-bold'
                      : scrolled 
                        ? 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/30 dark:hover:bg-white/5'
                        : 'text-white/90 hover:text-white hover:bg-white/20'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white dark:bg-school-navy-800 shadow-sm border border-white/60 dark:border-white/10 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button size="sm" className="px-6 rounded-full font-bold shadow-sm tracking-wide">
              LOGIN
            </Button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-xl border transition-colors ${
                scrolled 
                  ? 'text-slate-800 dark:text-slate-200 bg-white/50 dark:bg-black/30 backdrop-blur-md border-white/50 dark:border-white/10'
                  : 'text-white bg-transparent border-transparent hover:bg-white/20'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/30 dark:border-white/10 bg-white/80 dark:bg-black/80 backdrop-blur-xl"
          >
            <div className="px-4 pt-4 pb-8 space-y-3">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`block w-full text-left px-5 py-3.5 rounded-2xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-white dark:bg-school-navy-800 text-school-navy-950 dark:text-white shadow-sm border border-white/60 dark:border-white/10'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
              <div className="pt-6 flex flex-col space-y-3 px-2">
                <Button className="w-full rounded-2xl py-4 font-bold tracking-wide shadow-sm">
                  LOGIN
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
