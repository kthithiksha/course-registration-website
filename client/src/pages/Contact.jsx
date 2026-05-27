import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, AlertTriangle } from 'lucide-react';

const Contact = ({ showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const contactInfo = [
    { label: 'General Email Support', value: 'support@edusphere.edu', icon: Mail, detail: 'Response within 24 business hours' },
    { label: 'Admissions Telephone', value: '+1 (555) 019-2834', icon: Phone, detail: 'Mon-Fri from 9 AM to 6 PM PST' },
    { label: 'Campus Headquarters', value: '100 Technology Park, CA 94025', icon: MapPin, detail: 'Silicon Valley Innovation Hub' },
    { label: 'Standard Working Hours', value: 'Monday - Friday: 9 AM - 6 PM', icon: Clock, detail: 'Closed on weekends and holidays' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Your name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Your email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = 'Provide a valid email format';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'A subject is required';
    if (!formData.message.trim()) tempErrors.message = 'Please input a message';

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length > 0) {
      showToast('Please correct validation errors on the form.', 'error');
      return;
    }

    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      showToast('Your message was successfully received! We will respond shortly.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-glow-green">
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-display">
          Connect With <span className="text-gradient">EduSphere</span>
        </h1>
        <p className="mt-4 text-dark-300 leading-relaxed">
          Have queries about custom course curriculum breakdowns, corporate training partnerships or placement support pipelines? Contact our student service team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Info Grid (Left 5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {contactInfo.map((info, idx) => {
              const Icon = info.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl glass-panel flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-primary-600/10 border border-primary-500/20 text-primary-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-dark-400 mb-1">{info.label}</h4>
                    <p className="text-white text-sm font-semibold">{info.value}</p>
                    <p className="text-dark-500 text-xs mt-0.5">{info.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Premium Styled Mock Map Card Container */}
          <div className="p-6 rounded-2xl glass-panel relative overflow-hidden border border-white/5 shadow-xl h-64 flex flex-col justify-between">
            {/* Aesthetic mesh background representation */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-40"></div>
            
            {/* Styled visual elements inside mock map */}
            <div className="relative z-10 space-y-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-primary-500/20 text-primary-300 text-[10px] font-bold uppercase tracking-widest">Interactive Campus Guide</span>
              <h4 className="text-sm font-bold text-white">Silicon Valley Innovation Campus</h4>
              <p className="text-xs text-dark-400 leading-relaxed max-w-xs">Located directly next to standard research centers and global software giants.</p>
            </div>

            {/* Visual target pointer */}
            <div className="relative flex items-center justify-center h-24 w-full bg-dark-950/40 border border-white/5 rounded-xl">
              <div className="absolute w-6 h-6 rounded-full bg-primary-500/20 animate-ping"></div>
              <div className="absolute w-3 h-3 rounded-full bg-primary-500"></div>
              <span className="text-[10px] font-semibold text-primary-400 mt-10">EduSphere Hub Target Location</span>
            </div>
          </div>
        </div>

        {/* Form Grid (Right 7 Columns) */}
        <div className="lg:col-span-7">
          <form 
            onSubmit={handleContactSubmit}
            className="p-8 md:p-10 rounded-3xl glass-panel shadow-2xl space-y-6"
          >
            <h3 className="text-xl font-bold text-white border-b border-white/5 pb-4 mb-4">Send a General Inquiry</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name" 
                  className={`w-full px-4 py-3 rounded-xl glass-input text-sm ${errors.name ? 'border-red-500/50' : ''}`}
                />
                {errors.name && <p className="text-red-400 text-xs font-medium"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Your Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com" 
                  className={`w-full px-4 py-3 rounded-xl glass-input text-sm ${errors.email ? 'border-red-500/50' : ''}`}
                />
                {errors.email && <p className="text-red-400 text-xs font-medium"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.email}</p>}
              </div>

            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Subject</label>
              <input 
                type="text" 
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="What can we help you with?" 
                className={`w-full px-4 py-3 rounded-xl glass-input text-sm ${errors.subject ? 'border-red-500/50' : ''}`}
              />
              {errors.subject && <p className="text-red-400 text-xs font-medium"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.subject}</p>}
            </div>

            {/* Message Body */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-dark-300 uppercase tracking-wider block">Detailed Message</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Type your questions or comments here..." 
                rows={5}
                className={`w-full px-4 py-3 rounded-xl glass-input text-sm resize-none ${errors.message ? 'border-red-500/50' : ''}`}
              />
              {errors.message && <p className="text-red-400 text-xs font-medium"><AlertTriangle className="w-3.5 h-3.5 inline mr-1" />{errors.message}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-white hover:bg-dark-100 text-dark-950 font-bold transition-all duration-300 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 rounded-full border-t-2 border-b-2 border-dark-950 animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
