import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Calendar } from 'lucide-react';
import { Card } from './ui/Card';
import prog1 from '../assets/prog1.png';
import prog2 from '../assets/prog2.png';
import prog3 from '../assets/prog3.png';
import prog4 from '../assets/prog4.png';

export const Programmes: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'toddler' | 'kindergarten'>('all');

  const programmes = [
    {
      id: 'play-group',
      category: 'toddler',
      name: 'Play Group',
      age: '1.5 - 2.5 Years',
      timing: '09:00 AM - 11:30 AM',
      description: 'A welcoming space focusing on sensory-rich exploration, basic vocabulary, social integration, and motor skill enhancement through play.',
      color: 'from-amber-500/10 to-orange-500/10 dark:from-amber-500/20 dark:to-orange-500/20 text-amber-700 dark:text-amber-400 hover:border-amber-500/40',
      image: prog1
    },
    {
      id: 'nursery',
      category: 'toddler',
      name: 'Nursery',
      age: '2.5 - 3.5 Years',
      timing: '09:00 AM - 12:00 PM',
      description: 'Structured early literacy, numeracy introduction, creative arts, and cooperative play programs to cultivate independence and curiosity.',
      color: 'from-blue-500/10 to-indigo-500/10 dark:from-blue-500/20 dark:to-indigo-500/20 text-blue-700 dark:text-blue-400 hover:border-blue-500/40',
      image: prog2
    },
    {
      id: 'junior-kg',
      category: 'kindergarten',
      name: 'Junior KG',
      age: '3.5 - 4.5 Years',
      timing: '08:30 AM - 12:30 PM',
      description: 'Comprehensive math foundations, cursive writing readiness, environmental science, and structured logical thinking skills development.',
      color: 'from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/20 dark:to-teal-500/20 text-emerald-700 dark:text-emerald-400 hover:border-emerald-500/40',
      image: prog3
    },
    {
      id: 'senior-kg',
      category: 'kindergarten',
      name: 'Senior KG',
      age: '4.5 - 5.5 Years',
      timing: '08:30 AM - 12:30 PM',
      description: 'Advanced primary transition prep focusing on complex comprehension, mathematical additions, structural science experiments, and confidence building.',
      color: 'from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 text-purple-700 dark:text-purple-400 hover:border-purple-500/40',
      image: prog4
    }
  ];

  const filteredProgrammes = programmes.filter(prog => 
    filter === 'all' ? true : prog.category === filter
  );

  return (
    <section id="programmes" className="py-24 bg-slate-50/50 dark:bg-school-navy-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <p className="text-sm font-mono font-semibold uppercase tracking-wider text-school-gold-600 dark:text-school-gold-400">
            Our Learning Tracks
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Academic Programmes
          </h2>
          <div className="h-1.5 w-16 bg-school-gold-500 rounded-full mx-auto" />
          <p className="text-slate-650 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Curriculums mapped meticulously to provide appropriate pacing, cognitive challenges, and creative releases for early-years development.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center space-x-2.5 mb-16 flex-wrap gap-y-3">
          {[
            { id: 'all', label: 'All Age Groups' },
            { id: 'toddler', label: 'Toddler Programs (1.5 - 3.5 Yrs)' },
            { id: 'kindergarten', label: 'Kindergarten (3.5 - 5.5 Yrs)' },
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-4.5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 border focus:outline-none ${
                filter === btn.id
                  ? 'bg-school-navy-900 border-school-navy-900 text-white dark:bg-school-gold-500 dark:border-school-gold-500 dark:text-school-navy-950 font-semibold shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 dark:bg-transparent dark:border-slate-800 dark:text-slate-450 hover:bg-slate-50 dark:hover:bg-school-navy-900/60 shadow-sm'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Programmes Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProgrammes.map((prog) => (
              <motion.div
                layout
                key={prog.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="flex"
              >
                <Card className={`flex flex-col w-full p-0 border border-slate-200/60 dark:border-slate-800/60 relative overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 hover:shadow-xl dark:hover:shadow-school-navy-900`}>
                  
                  {/* Top Image Section */}
                  <div className="h-64 w-full overflow-hidden relative">
                    <img 
                      src={prog.image} 
                      alt={prog.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-school-navy-950/90 via-school-navy-950/30 to-transparent" />
                    
                    {/* Badge and Name over Image */}
                    <div className="absolute bottom-5 left-6 right-6 flex flex-row items-end justify-between">
                      <h3 className="text-2xl sm:text-3xl font-bold font-display text-white tracking-tight">
                        {prog.name}
                      </h3>
                      <span className="text-[11px] font-bold tracking-wide uppercase px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 shadow-sm">
                        {prog.age}
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className={`p-6 sm:p-8 flex-1 flex flex-col bg-gradient-to-br ${prog.color}`}>
                    
                    <div className="flex-1 space-y-6">
                      <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                        {prog.description}
                      </p>

                      {/* Programme Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400 pt-5 border-t border-slate-300/40 dark:border-slate-700/40">
                        <div className="flex items-center space-x-2.5">
                          <Clock className="w-4 h-4 opacity-80 flex-shrink-0" />
                          <span className="font-semibold">{prog.timing}</span>
                        </div>
                        <div className="flex items-center space-x-2.5">
                          <Calendar className="w-4 h-4 opacity-80 flex-shrink-0" />
                          <span className="font-semibold">Monday - Friday</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-300/40 dark:border-slate-700/40">
                      <button 
                        onClick={() => {
                          const el = document.getElementById('contact');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-[13px] font-bold uppercase tracking-widest opacity-90 hover:opacity-100 transition-opacity flex items-center space-x-2"
                      >
                        <span>Inquire about {prog.name}</span>
                        <motion.span
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          →
                        </motion.span>
                      </button>
                    </div>

                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};
