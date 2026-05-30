import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Dr. Ananya Goel',
      relation: 'Parent of Vihaan (Nursery)',
      stars: 5,
      title: 'Remarkable progress in safety & speech',
      text: 'As doctors, safety is our top concern. The School of Excellence provides a secure app that notifies us when Vihaan checks in/out. Plus, his vocabulary has blossomed over the past year thanks to their phonics module!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80'
    },
    {
      name: 'Rohan Deshmukh',
      relation: 'Parent of Kabir (Senior KG)',
      stars: 5,
      title: 'Superb primary school readiness',
      text: 'Our primary concern was the transition from Kindergarten to standard school. Oliver and the team did a fantastic job. Kabir can read simple sentences independently and performs basic mathematics with ease.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80'
    },
    {
      name: 'Meera & Kapil Iyer',
      relation: 'Parents of Tara (Play Group)',
      stars: 5,
      title: 'A second home for our toddler',
      text: 'Tara was very anxious on her first day, but the educators here are trained psychologists. Within a week, she was running to class with a smile. The school environment feels incredibly warm and nurturing.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80'
    },
    {
      name: 'Vikram Sethi',
      relation: 'Parent of Neil (Junior KG)',
      stars: 5,
      title: 'Amazing STEM focus for children',
      text: 'I am delighted with their inquiry-led classrooms. Neil is always asking questions about plants, shadows, and blocks. They teach kids HOW to think rather than WHAT to think.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=100&h=100&q=80'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50/50 dark:bg-school-navy-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-sm font-mono font-semibold uppercase tracking-wider text-school-gold-600 dark:text-school-gold-400">
            Parent Feedback
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Loved by Parents, Adored by Kids
          </h2>
          <div className="h-1.5 w-16 bg-school-gold-500 rounded-full mx-auto" />
        </div>

        {/* Testimonials Masonry/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
            >
              <Card hoverGlow className="flex flex-col justify-between h-full border border-slate-200/50 dark:border-slate-800/40 bg-white dark:bg-school-navy-900/60 p-7">
                <div className="space-y-4">
                  {/* Rating */}
                  <div className="flex items-center text-amber-500 space-x-0.5">
                    {Array.from({ length: rev.stars }).map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Review Title */}
                  <h3 className="text-base sm:text-lg font-bold font-display text-slate-800 dark:text-slate-100">
                    "{rev.title}"
                  </h3>

                  {/* Review Text */}
                  <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                    {rev.text}
                  </p>
                </div>

                {/* Profile row */}
                <div className="flex items-center space-x-3.5 pt-6 mt-6 border-t border-slate-200/30 dark:border-slate-800/30">
                  <img
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700 bg-slate-150"
                    src={rev.image}
                    alt={rev.name}
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      {rev.name}
                    </h4>
                    <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mt-0.5">
                      {rev.relation}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
