import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, CheckCircle, Send, Sparkles } from 'lucide-react';
import counselorImg from '../assets/admissions_counselor.png';

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    acceptTerms: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: val
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter your message';
    if (!formData.acceptTerms) newErrors.acceptTerms = 'You must accept the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '', acceptTerms: false });
    }, 1500);
  };

  return (
    <section id="contact" className="bg-[#0b0f19] relative overflow-hidden py-20 lg:py-28 flex items-center min-h-screen">

      {/* Decorative Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-school-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Absolutely positioned Counselor Image for perfect bottom alignment */}
      <div className="absolute bottom-0 left-[2%] xl:left-[8%] w-[450px] xl:w-[500px] hidden lg:block pointer-events-none z-10">
        <img
          src={counselorImg}
          alt="Admissions Counselor"
          className="w-full h-auto object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
        />

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">

          {/* Empty column to offset the absolute image */}
          <div className="lg:col-span-5 hidden lg:block"></div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full max-w-2xl mx-auto lg:mx-0">

            <div className="mb-10 text-center lg:text-left">
              <p className="text-school-gold-400 font-mono font-bold uppercase tracking-wider text-xs mb-4 inline-block px-3 py-1 bg-school-gold-500/10 rounded-full border border-school-gold-500/20">
                Admissions Desk
              </p>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-5 tracking-tight text-white">
                Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-school-gold-300 to-school-gold-600">touch</span>
              </h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Register for updates, schedule a personalized campus tour, or ask anything. We're here to help you navigate your child's future.
              </p>
            </div>

            {/* Contact Info Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <a href="mailto:Info@theschoolofexcellence.com" className="flex flex-col items-center lg:items-start p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] hover:border-white/[0.1] transition-all group cursor-pointer">
                <Mail className="w-5 h-5 text-school-gold-400 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-slate-200 text-[13px] font-medium text-center lg:text-left break-all">Info@theschoolofexcellence.com</span>
              </a>
              <a href="tel:+919067323444" className="flex flex-col items-center lg:items-start p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] hover:border-white/[0.1] transition-all group cursor-pointer">
                <Phone className="w-5 h-5 text-school-gold-400 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-slate-200 text-sm font-medium">+91 9067323444</span>
              </a>
              <a href="https://maps.app.goo.gl/y6rXwtpJeAYpjyccA?g_st=ic" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center lg:items-start p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.06] hover:border-school-gold-500/30 transition-all group cursor-pointer text-center lg:text-left">
                <MapPin className="w-5 h-5 text-school-gold-400 mb-3 group-hover:scale-110 transition-transform" />
                <span className="text-slate-200 text-sm font-medium">Navi Mumbai, MH</span>
                <span className="text-[10px] text-school-gold-500 mt-2 uppercase tracking-wider font-semibold opacity-0 group-hover:opacity-100 transition-opacity">Get Directions →</span>
              </a>
            </div>

            {/* Form Container */}
            <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-school-gold-500/50 to-transparent" />

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 relative z-10"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1.5 relative">
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider pl-1">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full px-5 py-3.5 rounded-xl border-0 text-slate-900 bg-white transition-all outline-none ring-2 ${focusedField === 'name' ? 'ring-school-gold-500 shadow-[0_0_15px_rgba(217,145,22,0.3)]' : 'ring-transparent hover:ring-white/50'
                            }`}
                        />
                        {errors.name && <p className="text-red-400 text-xs pl-1 pt-1 absolute -bottom-5">{errors.name}</p>}
                      </div>
                      <div className="space-y-1.5 relative">
                        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider pl-1">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full px-5 py-3.5 rounded-xl border-0 text-slate-900 bg-white transition-all outline-none ring-2 ${focusedField === 'email' ? 'ring-school-gold-500 shadow-[0_0_15px_rgba(217,145,22,0.3)]' : 'ring-transparent hover:ring-white/50'
                            }`}
                        />
                        {errors.email && <p className="text-red-400 text-xs pl-1 pt-1 absolute -bottom-5">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="space-y-1.5 relative pt-2">
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider pl-1">Your Message</label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="How can we help you?"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full px-5 py-3.5 rounded-xl border-0 text-slate-900 bg-white transition-all outline-none ring-2 resize-none placeholder-slate-400 ${focusedField === 'message' ? 'ring-school-gold-500 shadow-[0_0_15px_rgba(217,145,22,0.3)]' : 'ring-transparent hover:ring-white/50'
                          }`}
                      />
                      {errors.message && <p className="text-red-400 text-xs pl-1 pt-1 absolute -bottom-5">{errors.message}</p>}
                    </div>

                    <div className="flex items-center space-x-3 pt-6">
                      <div className="relative flex items-center">
                        <input
                          type="checkbox"
                          name="acceptTerms"
                          id="acceptTerms"
                          checked={formData.acceptTerms}
                          onChange={handleChange}
                          className="w-5 h-5 rounded border-white/20 bg-white/5 text-school-gold-500 focus:ring-school-gold-500 focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer transition-all"
                        />
                      </div>
                      <label htmlFor="acceptTerms" className="text-sm text-slate-300 cursor-pointer select-none">
                        I accept the privacy policy & terms
                      </label>
                      {errors.acceptTerms && <span className="text-red-400 text-xs ml-auto">{errors.acceptTerms}</span>}
                    </div>

                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-10 py-4 bg-school-gold-500 text-school-navy-950 font-bold rounded-xl hover:bg-school-gold-400 transition-all shadow-[0_0_20px_rgba(217,145,22,0.3)] hover:shadow-[0_0_30px_rgba(217,145,22,0.5)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-2 group"
                      >
                        <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
                        {!isSubmitting && (
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        )}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 mb-2 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                      <CheckCircle className="w-8 h-8 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-display font-bold text-white mb-3">
                        Message Sent!
                      </h3>
                      <p className="text-slate-300 text-lg leading-relaxed max-w-md">
                        Thank you for reaching out to us. Our admissions team has received your message and will be in touch shortly.
                      </p>
                    </div>
                    <div className="pt-6">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-8 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 transition-colors"
                      >
                        Send another inquiry
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
