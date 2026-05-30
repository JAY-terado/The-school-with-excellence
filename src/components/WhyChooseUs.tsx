import React from 'react';
import { ChevronRight } from 'lucide-react';
import mascotImg from '../assets/mascot_kids.png';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-16 md:py-24 bg-white dark:bg-school-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="space-y-5">
              <div className="h-[4px] w-16 bg-[#C4A47C]" />
              <h2 className="text-3xl md:text-5xl font-bold text-[#1e1e38] dark:text-white font-display tracking-tight">
                Why Choose Us
              </h2>
            </div>
            
            <div className="space-y-6 text-slate-500 dark:text-slate-400 text-[15px] leading-relaxed">
              <p>
                We provide a nurturing, safe, and engaging environment where every
                child feels valued and inspired to learn. Our child-centered approach
                encourages curiosity, creativity, and independent thinking. Through
                activity-based and experiential learning, children develop a deeper
                understanding of concepts while enjoying the learning process.
              </p>
              <p>
                We focus on building confidence, communication skills, and social
                development from an early age. Guided by experienced educators,
                each child receives the support needed to reach their full potential.
              </p>
              <p>
                Our balanced approach combines strong academic foundations with
                creative exploration for holistic growth and lifelong learning.
              </p>
            </div>

            <div className="pt-2">
              <a 
                href="#learn-more" 
                className="inline-flex items-center text-[15px] font-bold text-[#1e1e38] dark:text-white hover:text-[#C4A47C] dark:hover:text-[#C4A47C] transition-colors group"
              >
                Learn More 
                <ChevronRight className="w-4 h-4 ml-1 text-slate-400 group-hover:text-[#C4A47C] transition-colors" />
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-[110%] ml-auto">
              <img 
                src={mascotImg} 
                alt="School Mascot with Students" 
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

