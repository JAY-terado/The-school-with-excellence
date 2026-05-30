import React, { useState } from 'react';
import { Send, ArrowUp } from 'lucide-react';
import logoGold from '../assets/logo_gold.png';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800/80 pt-20 pb-8 relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-school-gold-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-slate-800/80">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center">
              <img 
                src={logoGold} 
                alt="The School of Excellence Logo" 
                className="w-full h-auto md:w-3/4 lg:w-auto lg:h-14 object-contain object-left" 
              />
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Providing premium early education foundations that inspire curiosity, holistic growth, and character building in kids.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3.5">
              {[
                { 
                  name: 'Facebook', 
                  href: '#', 
                  svg: (
                    <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
                    </svg>
                  ) 
                },
                { 
                  name: 'Twitter', 
                  href: '#', 
                  svg: (
                    <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ) 
                },
                { 
                  name: 'Instagram', 
                  href: '#', 
                  svg: (
                    <svg className="w-4.5 h-4.5 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ) 
                },
                { 
                  name: 'LinkedIn', 
                  href: '#', 
                  svg: (
                    <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  ) 
                }
              ].map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  aria-label={soc.name}
                  className="w-9 h-9 rounded-lg bg-school-navy-900 border border-slate-800/60 flex items-center justify-center text-slate-400 hover:text-school-gold-400 hover:border-school-gold-500/30 hover:bg-school-navy-800 transition-all duration-300"
                >
                  {soc.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Directories (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6 lg:gap-4">
            
            {/* Courses Directory */}
            <div className="space-y-4">
              <h4 className="text-xs font-display font-semibold uppercase tracking-widest text-slate-400">
                Courses
              </h4>
              <ul className="space-y-3 text-sm">
                {['Primary Years Programme', 'Middle Years Programme', 'Diploma Programme'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        const id = 'programmes';
                        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-slate-300 hover:text-school-gold-400 transition-colors text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Directory */}
            <div className="space-y-4">
              <h4 className="text-xs font-display font-semibold uppercase tracking-widest text-slate-400">
                Resources
              </h4>
              <ul className="space-y-3 text-sm">
                {['Smart classes', 'Library', 'Sports', 'Auditoriums and Halls'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-300 hover:text-school-gold-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* About Us Directory */}
            <div className="space-y-4">
              <h4 className="text-xs font-display font-semibold uppercase tracking-widest text-slate-400">
                About Us
              </h4>
              <ul className="space-y-3 text-sm">
                {['Contact', 'Help/Support', 'FAQ', 'Terms and Conditions'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-300 hover:text-school-gold-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Newsletter Box (3 cols) */}
          <div className="lg:col-span-3 space-y-4 md:col-span-2 lg:col-start-10">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-slate-400">
              Stay Updated
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Subscribe to our monthly newsletter for admissions schedules and pedagogy tips.
            </p>

            <form onSubmit={handleSubscribe} className="flex relative items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full bg-school-navy-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-school-gold-500 transition-all duration-200"
              />
              <button
                type="submit"
                className="absolute right-2 px-3 py-1.5 rounded-lg bg-school-gold-500 text-school-navy-950 hover:bg-school-gold-400 transition-colors"
              >
                {subscribed ? 'Sent' : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-emerald-400 pl-1">Subscribed successfully.</p>
            )}
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-slate-500 space-y-4 sm:space-y-0">
          <p>© 2026 The School of Excellence. All rights reserved.</p>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-slate-350 hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-355 hover:text-slate-300">Terms of Service</a>
            
            {/* Scroll to Top */}
            <button
              onClick={scrollToTop}
              className="p-2 bg-school-navy-950 hover:bg-school-navy-900 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors flex items-center justify-center"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
