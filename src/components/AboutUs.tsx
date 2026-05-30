import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Target, Compass, Users, CheckCircle } from 'lucide-react';
import { Card } from './ui/Card';

export const AboutUs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'philosophy' | 'vision' | 'mission' | 'who'>('philosophy');

  const tabs = [
    { id: 'philosophy', label: 'Our Philosophy', Icon: Heart },
    { id: 'vision', label: 'Our Vision', Icon: Target },
    { id: 'mission', label: 'Our Mission', Icon: Compass },
    { id: 'who', label: 'Who We Are', Icon: Users },
  ];

  const content = {
    philosophy: {
      title: 'Our Educational Philosophy',
      quote: '“Children are not vessels to be filled, but lamps to be lit.”',
      description: 'We follow a child-centric, discovery-led philosophy. We believe that learning is an organic process. By providing structured opportunities for play, critical investigation, and self-expression, we encourage children to construct their own knowledge base.',
      bullets: [
        'Holistic development (social, cognitive, physical, emotional)',
        'Discovery through sensory-rich environments',
        'Respecting individual child pacing and growth milestones'
      ],
      color: 'from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400'
    },
    vision: {
      title: 'Raising Future Ready Leaders',
      quote: '“To be a global benchmark for early-years and elementary pedagogy.”',
      description: 'Our vision is to build an inclusive community of lifelong learners who approach the world with curiosity, empathy, and resilience. We prepare children not just for standard academics, but for the complex global challenges of the future.',
      bullets: [
        'Cultivating global citizenship and eco-consciousness',
        'Fostering creative problem-solving and critical thinking',
        'Integrating digital literacy with real-world experiences'
      ],
      color: 'from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-blue-400'
    },
    mission: {
      title: 'Enabling Excellence Daily',
      quote: '“To deliver structured, high-integrity education in a safe, warm ecosystem.”',
      description: 'We are committed to maintaining the highest standards of safety, curricula, and professional teaching. Our mission is to engineer an environment where parents have full transparency, teachers are empowered, and children are inspired to reach their potential.',
      bullets: [
        '100% transparent and safety-vetted campus operations',
        'Continuous teacher empowerment and modern training workshops',
        'Curricular alignment with global early-years standards (EYFS)'
      ],
      color: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400'
    },
    who: {
      title: 'An Elite Team of Educators',
      quote: '“Dedicated to creating a home away from home.”',
      description: 'The School of Excellence was founded by a team of visionary academicians, child psychologists, and senior early-years coaches. Together, our faculty brings over 35 years of collective experience in building premium school foundations.',
      bullets: [
        'Certified early childhood educators (ECE degree holders)',
        'In-house child counselor and behavioral therapist support',
        'Caring auxiliary staff trained in emergency first aid and child safety'
      ],
      color: 'from-purple-500/10 to-indigo-500/10 text-purple-600 dark:text-purple-400'
    }
  };

  return (
    <section id="about-us" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration orb */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-school-navy-700/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[280px] h-[280px] rounded-full bg-school-gold-600/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-sm font-mono font-semibold uppercase tracking-wider text-school-gold-450 text-school-gold-400">
            About Our Institution
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Nurturing Minds, Creating Future
          </h2>
          <div className="h-1.5 w-16 bg-school-gold-500 rounded-full mx-auto" />
        </div>

        {/* Interactive Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Tab Selectors */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible no-scrollbar space-x-4 lg:space-x-0 lg:space-y-4 pb-4 lg:pb-0">
            {tabs.map((tab) => {
              const TabIcon = tab.Icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-3.5 px-6 py-4 rounded-2xl text-left font-display font-medium text-sm sm:text-base border transition-all duration-350 flex-shrink-0 lg:flex-shrink-1 focus:outline-none ${
                    isActive
                      ? 'bg-school-navy-800 border-school-gold-500 text-school-gold-400 shadow-md shadow-school-gold-500/5'
                      : 'bg-school-navy-950/40 border-slate-800 text-slate-400 hover:bg-school-navy-800/40 hover:text-slate-200'
                  }`}
                >
                  <TabIcon className={`w-5 h-5 ${isActive ? 'text-school-gold-400' : 'text-slate-500'}`} />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Tab Content */}
          <div className="lg:col-span-8">
            <Card className="bg-school-navy-950/50 border border-slate-800/60 p-8 sm:p-10 rounded-3xl min-h-[400px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Tab Title */}
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono font-semibold uppercase bg-school-gold-500/10 text-school-gold-400 px-3 py-1 rounded-full border border-school-gold-500/20">
                      Active Pillar
                    </span>
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white">
                    {content[activeTab].title}
                  </h3>

                  {/* Quote */}
                  <p className="italic text-school-gold-400 font-medium text-base">
                    {content[activeTab].quote}
                  </p>

                  {/* Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {content[activeTab].description}
                  </p>

                  {/* Highlights Bullets */}
                  <div className="space-y-3 pt-4 border-t border-slate-800/50">
                    {content[activeTab].bullets.map((bullet, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-school-gold-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-350 text-sm leading-relaxed">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </Card>
          </div>

        </div>

      </div>
    </section>
  );
};
