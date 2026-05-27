import React from 'react';
import { ArrowRight, Star, ShieldCheck, Users, Briefcase, Award, Zap, Terminal } from 'lucide-react';

const Home = ({ setActivePage }) => {
  const stats = [
    { number: '15K+', label: 'Enrolled Trainees', icon: Users, color: 'text-primary-400' },
    { number: '98%', label: 'Success Placement', icon: Briefcase, color: 'text-secondary-400' },
    { number: '4.9/5', label: 'Student Rating', icon: Star, color: 'text-yellow-400' },
    { number: '50+', label: 'Global Mentors', icon: Award, color: 'text-primary-400' },
  ];

  const features = [
    {
      title: 'Industry Led Mentorship',
      description: 'Acquire real practical training directly from engineering leaders currently working at elite global tech firms.',
      icon: Terminal,
      glow: 'shadow-primary-500/10'
    },
    {
      title: 'Fully Hand-On Curriculum',
      description: 'Move past static videos. Gain actual capability by building 10+ live enterprise-level production applications.',
      icon: Zap,
      glow: 'shadow-secondary-500/10'
    },
    {
      title: 'Career Placement Program',
      description: 'Access 1-on-1 resume optimization, targeted interview preparation, and direct job hiring pipelines.',
      icon: ShieldCheck,
      glow: 'shadow-purple-500/10'
    }
  ];

  const reviews = [
    {
      name: 'Samantha Vance',
      role: 'Full Stack Engineer at Microsoft',
      comment: 'EduSphere completely transformed my coding journey! The hands-on React & Node.js backend training was incredible, and I got hired right after finishing my capstone project.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Rohan Sharma',
      role: 'React Developer at Netflix',
      comment: 'The focus on practical engineering principles and duplicate-free database design is what sets this training apart. Highly recommended if you want a premium engineering career.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="relative w-full bg-glow-purple bg-glow-green overflow-hidden pb-16">
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 text-center">
        {/* Glowing badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border-white/10 text-xs font-semibold uppercase tracking-widest text-primary-400 mb-6 animate-pulse-slow">
          <span className="w-2 h-2 rounded-full bg-primary-500 animate-ping"></span>
          <span>Curriculum Released for 2026</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-display text-white max-w-5xl mx-auto leading-[1.1]">
          Bridge the Gap to <br />
          <span className="text-gradient">Elite Software Engineering</span>
        </h1>

        <p className="mt-8 text-lg sm:text-xl text-dark-300 max-w-3xl mx-auto leading-relaxed">
          Master real-world software craftsmanship. Secure structured hands-on professional course training across modern high-paying tech domains today.
        </p>

        {/* Call to Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => setActivePage('register')}
            className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-semibold shadow-xl shadow-primary-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <span>Register Now</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => setActivePage('courses')}
            className="flex items-center justify-center space-x-2 w-full sm:w-auto px-8 py-4 rounded-2xl glass-panel glass-panel-hover text-white hover:text-primary-300 font-semibold transition-all duration-300"
          >
            <span>Explore Courses</span>
          </button>
        </div>
      </section>

      {/* 2. Stats Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="p-6 rounded-2xl glass-panel shadow-lg flex flex-col items-center justify-center text-center">
                <div className={`p-3 rounded-xl bg-white/5 ${stat.color} mb-3`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1 font-display">
                  {stat.number}
                </div>
                <div className="text-dark-400 text-sm font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            The EduSphere Engineering Advantage
          </h2>
          <p className="mt-4 text-dark-300 leading-relaxed">
            Standard courses give you documentation; we give you real structural coding capabilities, standard architectures, and elite placement pathways.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div key={i} className={`p-8 rounded-2xl glass-panel glass-panel-hover shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-2 ${feat.glow}`}>
                <div className="w-12 h-12 rounded-xl bg-primary-600/10 border border-primary-500/20 text-primary-400 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feat.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display">
            What Our Successful Graduates Say
          </h2>
          <p className="mt-4 text-dark-300">
            Join thousands of successful developers who successfully elevated their technical capabilities and secured elite jobs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, i) => (
            <div key={i} className="p-8 rounded-2xl glass-panel shadow-lg flex flex-col justify-between space-y-6">
              <p className="text-dark-200 text-base italic leading-relaxed">
                "{rev.comment}"
              </p>
              
              <div className="flex items-center space-x-4">
                <img 
                  src={rev.avatar} 
                  alt={rev.name} 
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-500/30"
                />
                <div>
                  <h4 className="text-white font-bold">{rev.name}</h4>
                  <p className="text-primary-400 text-xs font-semibold">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Direct Call to Action Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="relative rounded-3xl glass-panel border border-primary-500/20 p-12 text-center overflow-hidden">
          {/* Decorative glowing gradient sphere */}
          <div className="absolute -bottom-48 -right-48 w-96 h-96 rounded-full bg-primary-600/20 blur-3xl pointer-events-none"></div>
          <div className="absolute -top-48 -left-48 w-96 h-96 rounded-full bg-secondary-600/10 blur-3xl pointer-events-none"></div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-display leading-tight">
            Ready to Accelerate Your <br />
            <span className="text-gradient">Professional Career?</span>
          </h2>
          <p className="mt-6 text-dark-300 max-w-2xl mx-auto leading-relaxed">
            Secure your cohort registration today. Limited capacity is available for 2026 slots to ensure elite 1-on-1 mentorship attention.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setActivePage('register')}
              className="px-8 py-4 rounded-xl bg-white text-dark-950 font-bold hover:bg-dark-100 transition-colors duration-300 w-full sm:w-auto shadow-lg"
            >
              Get Started Instantly
            </button>
            <button 
              onClick={() => setActivePage('contact')}
              className="px-8 py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/5 transition-all duration-300 w-full sm:w-auto"
            >
              Talk to Advisor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
