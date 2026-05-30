import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';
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
    <section id="contact" className="bg-[#0f1423] relative flex items-end pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-end">
          
          {/* Left Column: Counselor Photo */}
          <div className="lg:col-span-5 hidden lg:flex justify-center items-end h-full">
            <img
              src={counselorImg}
              alt="Admissions Counselor"
              className="w-full h-auto max-w-md object-contain object-bottom drop-shadow-2xl translate-y-2"
            />
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 pb-24 lg:pb-32 pt-10 text-white flex flex-col justify-center">
            
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
              Contact us
            </h2>
            <p className="text-slate-300 mb-10 text-lg">
              register for dailly updates
            </p>

            {/* Contact Info Row */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-4 text-sm mb-10 text-slate-200">
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>hello@relume.io</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5" />
                <span>+1 (555) 000-0000</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>123 Sample St, Sydney NSW 2000 AU</span>
              </div>
            </div>

            {/* Form */}
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border-0 text-slate-900 bg-white focus:ring-2 focus:ring-school-gold-500"
                      />
                      {errors.name && <p className="text-red-400 text-xs">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-medium">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded border-0 text-slate-900 bg-white focus:ring-2 focus:ring-school-gold-500"
                      />
                      {errors.email && <p className="text-red-400 text-xs">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium">Message</label>
                    <textarea
                      name="message"
                      rows={6}
                      placeholder="Type your message..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded border-0 text-slate-900 bg-white focus:ring-2 focus:ring-school-gold-500 resize-none"
                    />
                    {errors.message && <p className="text-red-400 text-xs">{errors.message}</p>}
                  </div>

                  <div className="flex items-center space-x-3 pt-2">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      checked={formData.acceptTerms}
                      onChange={handleChange}
                      className="w-4 h-4 rounded border-0 bg-white text-black focus:ring-black focus:ring-offset-0 cursor-pointer"
                    />
                    <span className="text-sm cursor-pointer" onClick={() => setFormData(p => ({...p, acceptTerms: !p.acceptTerms}))}>I accept the Terms</span>
                    {errors.acceptTerms && <span className="text-red-400 text-xs ml-2">{errors.acceptTerms}</span>}
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-2.5 bg-white text-black font-semibold rounded hover:bg-slate-100 transition-colors"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 space-y-6 bg-white/5 rounded-xl p-8 border border-white/10 backdrop-blur-sm"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <CheckCircle className="w-10 h-10 text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-slate-300 leading-relaxed">
                        Thank you for reaching out. We have received your inquiry and our team will get back to you shortly.
                      </p>
                    </div>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2 border border-white/30 text-white rounded hover:bg-white/10 transition-colors text-sm"
                    >
                      Send another message
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
};
