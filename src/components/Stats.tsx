import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Counter: React.FC<{ target: number; suffix?: string; prefix?: string; duration?: number }> = ({ target, suffix = '', prefix = '', duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, target, duration]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
};

export const Stats: React.FC = () => {
  const statsList = [
    { label: 'Student-Teacher Ratio', target: 15, prefix: '', suffix: ':1', desc: 'Personalized attention' },
    { label: 'Safety Audits Passed', target: 100, prefix: '', suffix: '%', desc: 'Clean safety record' },
    { label: 'Co-curricular Activities', target: 30, prefix: '', suffix: '+', desc: 'Arts, sports & science' },
    { label: 'Successful Alumni', target: 1500, prefix: '', suffix: '+', desc: 'Outstanding foundations' }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-tr from-school-navy-900 to-school-navy-950 text-white overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {statsList.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="text-center space-y-2 border-r border-white/5 last:border-0"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-school-gold-400">
                <Counter target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <p className="text-sm font-semibold text-slate-100">{stat.label}</p>
              <p className="text-xs text-slate-400 max-w-[150px] mx-auto leading-relaxed">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
